// Publishes the version that is ready on this branch. The app never uses this file.
//
//     node tools/publish.js              # from the worktree of the branch, with everything committed
//     node tools/publish.js --workers=2  # the options go to the tests
//
// It checks the version, merges the branch into the published main, tests the result, pushes it,
// waits until the site shows the version, and tags the merge. It stops at the first step that fails.
// If it stops after the push, run it again: it finds the merge on main, and does only what is left.
// See "Versions" in AGENTS.md.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const ROOT = join(import.meta.dirname, "..");
const SITE = "https://jorgemiralles.github.io/flageeks/";
const VERSIONS_FILE = "js/versions.js";
const VERSION_COPIES = ["specs/version/version.feature", "specs/version/spec.md", "tests/version.spec.js"];
const SITE_CHECK_SECONDS = 15;
const SITE_WAIT_MINUTES = 30; // The time limits of the two jobs in test-and-deploy.yml, and a little more.

class Stop extends Error {}

function run(command, args, options) {
  const result = spawnSync(command, args, { cwd: ROOT, encoding: "utf8", ...options });
  if (result.error) throw new Stop(`${command} could not start: ${result.error.message}`);
  return result;
}

// Runs git and returns what it prints. With a message, that is the reason to stop if git fails.
function git(args, message = `git ${args[0]} failed.`) {
  const { status, stdout, stderr } = run("git", args);
  if (status !== 0) throw new Stop(`${message}\n${stdout}${stderr}`.trim());
  return stdout.trim();
}

const gitSucceeds = (...args) => run("git", args).status === 0;

const step = (text) => console.log(`\n> ${text}`);

async function readVersions(source) {
  const { VERSIONS } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
  return VERSIONS;
}

function isNewer(version, other) {
  const [a, b] = [version, other].map((text) => text.split(".").map(Number));
  const index = a.findIndex((number, i) => number !== b[i]);
  return index !== -1 && a[index] > b[index];
}

function today() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
}

async function readSite() {
  const response = await fetch(`${SITE}${VERSIONS_FILE}?${Date.now()}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return readVersions(await response.text());
}

// The merge of this commit on the published main, if there is one.
function findMerge(commit) {
  return git(["rev-list", "--first-parent", "--merges", "--parents", "origin/main"])
    .split("\n")
    .map((line) => line.split(" "))
    .find(([, , merged]) => merged === commit)?.[0];
}

function checkVersion({ version, date }, published) {
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Stop(`"${version}" in ${VERSIONS_FILE} is not a version number.`);
  if (published.some((other) => other.version === version)) {
    throw new Stop(`Version ${version} is already on main. Raise it on the branch, and commit it.`);
  }
  if (!isNewer(version, published[0].version)) {
    throw new Stop(`Version ${version} is not newer than ${published[0].version}, the one on main. Raise it on the branch.`);
  }
  if (date !== today()) {
    throw new Stop(`The date of version ${version} is ${date}, and today is ${today()}. Change it on the branch.`);
  }
  const outdated = VERSION_COPIES.filter((file) => !readFileSync(join(ROOT, file), "utf8").includes(version));
  if (outdated.length) throw new Stop(`Version ${version} is missing in ${outdated.join(", ")}.`);
}

function merge(branch) {
  git(["switch", "--detach", "origin/main"]);
  const { status, stdout, stderr } = run("git", ["merge", "--no-ff", "-m", `Merge branch '${branch}'`, branch]);
  if (status === 0) return;

  const files = git(["diff", "--name-only", "--diff-filter=U"]);
  if (gitSucceeds("rev-parse", "--verify", "--quiet", "MERGE_HEAD")) git(["merge", "--abort"]);
  throw new Stop(
    files
      ? `The merge has conflicts in:\n${files}\nRun "git merge origin/main" on the branch, solve them, commit, and try again.`
      : `The merge failed.\n${stdout}${stderr}`.trim(),
  );
}

// A merge without conflicts can still leave the versions of both sides in the wrong order.
async function checkMergedVersions(version, published) {
  const merged = (await readVersions(readFileSync(join(ROOT, VERSIONS_FILE), "utf8"))).map((entry) => entry.version);
  const isComplete = published.every((entry) => merged.includes(entry.version));
  if (merged[0] !== version || merged[1] !== published[0].version || !isComplete) {
    throw new Stop(`After the merge, ${VERSIONS_FILE} doesn't have ${version} and then every version of main. Merge origin/main into the branch, and correct it.`);
  }
}

function test(options) {
  let cli;
  try {
    cli = createRequire(import.meta.url).resolve("@playwright/test/cli");
  } catch {
    throw new Stop('Playwright is not installed. Run "npm ci" in the main checkout.');
  }
  // The results go to a local folder, because the repo can be on a slow disk.
  const output = mkdtempSync(join(tmpdir(), "flageeks-tests-"));
  const { status } = run(process.execPath, [cli, "test", `--output=${output}`, ...options], { stdio: "inherit" });
  if (status !== 0) throw new Stop("The tests failed on the merged code.");
}

// Merges, tests and pushes. It always goes back to the branch, and returns the merge commit.
async function publish(branch, version, published, testOptions) {
  // Ctrl+C stops the tests, and this script then goes back to the branch.
  const ignore = () => {};
  process.on("SIGINT", ignore);
  try {
    step(`Merging ${branch} into origin/main`);
    merge(branch);
    await checkMergedVersions(version, published);
    const commit = git(["rev-parse", "HEAD"]);

    step("Testing the merged code");
    test(testOptions);
    if (git(["rev-parse", "HEAD"]) !== commit || git(["status", "--porcelain"])) {
      throw new Stop("The files changed during the tests, so the tests are not valid.");
    }

    step("Pushing main");
    git(
      ["push", "origin", `${commit}:refs/heads/main`],
      "The push failed. If it was rejected, another session merged first: raise the version on the branch if it is used now, and try again.",
    );
    return commit;
  } finally {
    if (!gitSucceeds("switch", branch)) console.error(`Could not go back to the branch: run "git switch ${branch}".`);
    process.off("SIGINT", ignore);
  }
}

async function waitForSite({ version, date }) {
  const end = Date.now() + SITE_WAIT_MINUTES * 60_000;
  let problem;
  while (Date.now() < end) {
    try {
      // Another session can publish a newer version meanwhile, so this one may not be the first.
      const versions = await readSite();
      if (versions.some((entry) => entry.version === version && entry.date === date)) return;
      problem = `it shows ${versions[0].version}`;
    } catch (error) {
      problem = error.message;
    }
    await sleep(SITE_CHECK_SECONDS * 1000);
  }
  throw new Stop(
    `The site doesn't show version ${version} after ${SITE_WAIT_MINUTES} minutes (${problem}). main is pushed, but there is no tag. ` +
      "Look at the run in GitHub Actions. When the site is right, run this script again to make the tag.",
  );
}

function tag({ version, news }, commit) {
  const name = `v${version}`;
  if (gitSucceeds("rev-parse", "--verify", "--quiet", `refs/tags/${name}`)) {
    // Left by an earlier run that could not push it.
    if (git(["rev-parse", `${name}^{commit}`]) !== commit) {
      throw new Stop(`There is a local tag ${name} on another commit. It is not pushed: check it, and delete it.`);
    }
  } else {
    const changes = news?.en ?? ["Nothing new in the app"];
    git(["tag", "-a", name, "-m", `Version ${version}`, "-m", changes.map((text) => `- ${text}`).join("\n"), commit]);
  }
  git(["push", "origin", `refs/tags/${name}`], `The tag ${name} could not be pushed. Run this script again.`);
}

async function main() {
  step("Checking the branch and the version");
  const branch = git(["branch", "--show-current"]);
  if (!branch || branch === "main") throw new Stop("Run this from the branch to publish, in its own worktree.");
  if (git(["status", "--porcelain"])) throw new Stop("There are changes that are not committed.");
  git(["fetch", "origin"]);

  const [entry] = await readVersions(git(["show", `HEAD:${VERSIONS_FILE}`]));
  const { version } = entry;
  const isTagged = git(["ls-remote", "origin", `refs/tags/v${version}`]) !== "";
  let commit = findMerge(git(["rev-parse", "HEAD"]));

  if (isTagged) {
    throw new Stop(commit ? `Version ${version} is already published.` : `The tag v${version} is already used. Raise the version on the branch.`);
  }
  if (commit) {
    console.log(`Version ${version} is already on main, without a tag. Only the last steps are left.`);
  } else {
    const published = await readVersions(git(["show", `origin/main:${VERSIONS_FILE}`]));
    checkVersion(entry, published);
    if (gitSucceeds("rev-parse", "--verify", "--quiet", `refs/tags/v${version}`)) {
      throw new Stop(`There is already a local tag v${version}. It is not pushed: check it, and delete it.`);
    }
    // Better to know now than after the push.
    await readSite().catch((error) => {
      throw new Stop(`Could not read the site, ${SITE}: ${error.message}`);
    });
    commit = await publish(branch, version, published, process.argv.slice(2));
  }

  step(`Waiting until the site shows version ${version}`);
  await waitForSite(entry);

  step(`Tagging ${commit.slice(0, 7)} as v${version}`);
  tag(entry, commit);
  console.log(`\nVersion ${version} is published: ${SITE}`);
}

try {
  await main();
} catch (error) {
  if (!(error instanceof Stop)) throw error;
  console.error(`\nStopped: ${error.message}`);
  process.exitCode = 1;
}

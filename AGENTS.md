# AGENTS.md

## Project

Flageeks: a web app to learn the flags of the world.

## Tech stack and constraints

- Plain HTML5, CSS3 and JavaScript (ES2020). No frameworks, libraries, dependencies or build step.
- There are four exceptions, and the app never uses any of them: the test tooling (`@playwright/test`, as a dev dependency), `tools/maps.py`, a Python script that draws the country maps and the world map, `tools/looks.js`, a Node.js script that writes the colours of each flag, and `tools/publish.js`, a Node.js script that publishes a version.
- The app is always served over HTTP(S). Opening `index.html` from disk (`file://`) is **not** supported.
- Use **native ES modules**: one entry point, `<script type="module" src="js/app.js">`, which imports everything else. Write imports with `./` and the `.js` extension (`import { COUNTRIES } from "./countries.js"`), because browsers don't resolve bare names. Only two scripts are outside the modules: the small inline one in the `<head>` of `index.html`, which applies the saved theme and language before the first paint, and the service worker, `sw.js`.
- The app works offline. When you add, rename or remove a stylesheet or a module, update `APP_FILES` in `sw.js` and `APP_FILE_COUNT` in `tests/pwa.spec.js`. Flags and maps need no change: `js/pwa.js` saves those of every country in `COUNTRIES`, and the photos of their leaders and famous people. When you add a photo, update `PHOTO_COUNT` in `tests/pwa.spec.js`, and when you add the flag of a territory, `TERRITORY_FLAG_COUNT`.
- Opening the app gives the saved version at once. Then the app downloads a newer one by itself, and opens it on the home screen (`specs/update/spec.md`). The browser installs a changed `sw.js` by itself, so a new worker must also work with the older versions of the app that people still have.
- Keep data in JS modules that export constants. They load with the module graph, so no `fetch` or async loading is needed.
- Target the latest Chrome, Edge, Firefox and Safari, on desktop and mobile.

## Running locally

Use the **Live Server** extension for VS Code (`ritwickdey.LiveServer`), version **5.7.10 or later**. With an older one, a malicious web page can read the files of the project while the server is running ([CVE-2025-65717](https://nvd.nist.gov/vuln/detail/CVE-2025-65717)).

To run the app:

1. Open the repository root folder in VS Code.
2. Click **Go Live** in the status bar, or right-click `index.html` → **Open with Live Server**.
3. The app opens at `http://127.0.0.1:5500/` and reloads on every save. On this port, 5500, the service worker leaves every request to the browser, so changes are seen at once. To try the app offline, use `node tests/server.js`.

## Deployment

The app is deployed to **GitHub Pages** at `https://jorgemiralles.github.io/flageeks/`.

- **Source:** GitHub Actions. On every push to `main`, `.github/workflows/test-and-deploy.yml` runs the tests and then publishes the repository root (`/`), only if they pass. There is no build: the files in the repo are the site.
- **Subpath:** the site is served under `/flageeks/`, not at the domain root. Always use **relative paths** (`css/styles.css`, `assets/flags/ar.svg`), never root-absolute ones (`/css/styles.css`), which would break on Pages.
- **Case-sensitive:** Pages runs on a case-sensitive file system, unlike Windows. File names and the paths that point to them must match exactly. Keep all file names lowercase.
- **Entry point:** `index.html` stays at the repository root.
- **No Jekyll:** keep an empty `.nojekyll` file at the root, so Pages serves the files as they are and doesn't skip files or folders that start with `_`.
- **Everything is public:** every file in the repo is served, including `specs/` and `AGENTS.md`. Never put secrets or private data anywhere in the repo.

## Project structure

```
index.html            # also holds the drawings of the avatars, one <symbol> each, made for this app
manifest.webmanifest  # name, icons and window mode of the installed app
sw.js                 # service worker: saves the app's files for offline use
css/styles.css
js/app.js             # entry module: state, rendering, events
js/backup.js          # link with the levels and the points: saves and restores them
js/continents.js      # choice of one continent, in the quiz, or of several, in the search and, with their shapes, in Learn
js/countries.js       # module exporting COUNTRIES
js/difficulty.js      # difficulties of the quiz: their rules, and the choice of the wrong flags and capitals
js/flip.js            # flip animation between the two sides of the card
js/images.js          # shows flags and photos without the previous one, and loads them early
js/language.js        # language picker, and the functions that give texts and values in that language
js/looks.js           # module exporting LOOKS: the colours of each flag, written by tools/looks.js
js/points.js          # points of the quiz: those of each test and the total
js/profile-window.js  # button and window of the profiles: changes, adds, renames and deletes them
js/profiles.js        # profiles of the people who share the device: their names and avatars, and the one in use
js/progress.js        # level of each flag in the quiz: the flags screen, with its numbers, and the window to choose a level
js/pwa.js             # registers sw.js and saves the flags, maps and photos for offline use
js/quiz.js            # quiz: guess the country of a random flag, or the flag or the capital of a random country, from several options
js/search.js          # search dialog: finds a country by its name or its capital, and filters the cards by continent
js/slide.js           # slide animation and swipe gesture for the card
js/sound.js           # sounds of the quiz answers, and the picker that turns them off
js/spanish.js         # module exporting SPANISH: the Spanish for the values in countries.js
js/texts.js           # module exporting TEXTS: the interface texts in English and Spanish
js/theme.js           # theme picker: system, light or dark
js/timer.js           # timer of each question of the quiz, and its picker
js/version.js         # bottom of the home screen: the version, the message of a new one, and What's new
js/versions.js        # module exporting VERSIONS: the number, the date and the changes of each version
js/world.js           # module exporting WORLD: the shape of each country on the world map, written by tools/maps.py
js/world-map.js       # world map of the flags screen: the colour of each country, the continents, the zoom and the presses
assets/flags/<code>.svg # flag of each country, and of each territory with its own
assets/flags/license.txt # licence of the flag-icons artwork
assets/maps/<code>.svg # map of each country, made from Natural Earth (public domain)
assets/maps/<code>-peoples.svg # map of the official languages of each country, made the same way
assets/maps/<code>-religions.svg # map of the religions of each country, made the same way
assets/leaders/<code>.jpg # photo of the leader of each country
assets/leaders/<code>-head-of-state.jpg # photo of the president or monarch, where it is someone else
assets/leaders/license.txt # author, source and licence of each photo
assets/famous/<code>-<role>.jpg # photo of each famous person of a country
assets/famous/license.txt # author, source and licence of each photo
assets/icons/         # app icons: icon.svg and the PNG files exported from it
specs/<feature>/      # one folder per feature
tests/<story>.spec.js # automated tests, one file per tested .feature file
tests/countries.spec.js # checks the data and the files of every country
tests/server.js       # serves the app for the tests, and to try it by hand
tests/site.js         # the static server itself, which can also lose the connection or publish another version
tests/port.js         # port of that server, different in each worktree
tests/helpers.js      # functions shared by the tests
tools/maps.py         # draws the files in assets/maps/, and writes js/world.js
tools/looks.js        # writes js/looks.js, to know which flags look alike
tools/publish.js      # publishes a version: merges, tests, pushes and tags it
playwright.config.js  # browsers and test settings
.github/workflows/    # runs the tests, then deploys main to Pages
```

- Flag and map files are named with the lowercase ISO 3166-1 alpha-2 code (`ar.svg`, `es.svg`).

## Country maps

`tools/maps.py` draws `assets/maps/<code>.svg` from [Natural Earth](https://www.naturalearthdata.com/) data. It isn't a build step: run it by hand and commit the files it writes. It needs [uv](https://docs.astral.sh/uv/), which installs Python and the libraries, and an internet connection the first time, to download the data to the system's temporary folder.

```
uv run tools/maps.py Japan "South Korea"  # only these countries
uv run tools/maps.py                      # all of them and the world map, in several minutes
uv run tools/maps.py --world              # only the world map, js/world.js
```

After a change to one country, draw only that one. After a change to the script itself, draw all of them, and check with `git diff --stat` that only the maps you meant to change are different.

To add a country:

1. Add it to `js/countries.js`, with its `neighbours`, its `map` path and its `religions`. The script reads them from there.
2. Add its values to `js/spanish.js`, and the names of new neighbours, unless they are the same in Spanish. The script reads the Spanish names from there.
3. Run the script with its name. If it says that a name isn't in Natural Earth, add the name used there to `NATURAL_EARTH_NAMES`.
4. Look at the map in the app, on a desktop and on a phone, in both languages. If a name is badly placed or the country is too small, adjust it in `SETTINGS`, and run the script again.
5. Update `COUNTRY_COUNT` and `EXTRA_MAP_COUNT` (two more per country) in `tests/pwa.spec.js`, and add the code and the name to `NAMES` in `tests/helpers.js`.
6. Run `node tools/looks.js`, which writes the colours of the flags in `js/looks.js`. Run it too when a flag changes. Don't edit that file by hand.
7. Run `uv run tools/maps.py --world`, which writes the shapes of the world map in `js/world.js`, and look at the country on the map of **Your flags**, in its continent. The choices for that map are in `specs/world/spec.md`.

For each country, the script also draws `assets/maps/<code>-peoples.svg`, the map of its official languages, from the Natural Earth provinces. Its areas are in `LANGUAGE_AREAS`, with the same colour numbers as the key in `js/countries.js`: change both together. The choices for those maps are in `specs/peoples/spec.md`.

It also draws `assets/maps/<code>-religions.svg`, the map of its religions, with stripes where a second religion has at least 20% of the population. The regions of the countries that are split are in `RELIGION_AREAS`, in the same order as `religions.key` in `js/countries.js`: change both together. Split a country only with a census, a church register or the figures of its official statistics office. For a country with one colour, use the census, or else a survey, a register or an estimate. The app shows no sources, so write the source of every figure in `specs/religions/spec.md`, with the choices, and leave `share` out where no figure is published.

The maps of the countries that share a land border with a territory of another one name it, from `borderTerritories` in `js/countries.js`: see `specs/territories/spec.md`.

Don't edit the map files by hand, because the script overwrites them. The choices about borders are in `specs/map/spec.md`.

## Coding conventions

- **JavaScript:** no global variables. Share code and data through `export` / `import` only. Modules already run in strict mode and are deferred, so they don't need a `"use strict"` line or a `DOMContentLoaded` listener.
- **Rendering:** write to the page with `textContent` only, never `innerHTML`.
- **Languages:** every text the user sees is in English and in Spanish. Interface texts go in `js/texts.js`, with the same key in both languages, and country data in `js/spanish.js`. The texts in `index.html` are the English ones, with a `data-text`, `data-label` or `data-title` attribute that names their key. Check Spanish names against a source.
- **Element ids:** the ids in `index.html` are a contract between the JS modules, later features and tests. Don't rename them; add new ones instead.
- **Data:** store raw values (for example population as an integer) and format them only when they're shown, with `Intl.NumberFormat`.
- **CSS:** every colour is a CSS custom property. Components use the variables only, never hard-coded colours.
- **Hidden elements:** use the `hidden` attribute. The stylesheet keeps `[hidden] { display: none !important; }`.
- **Flags:** one SVG file per flag with a 3:2 viewBox (`0 0 300 200`), shown with `<img>`. Never use emoji flags, because Windows doesn't render them.

## Accessibility

- Use native `<button>` and form elements for every control.
- Give icon-only buttons an `aria-label`, and give every flag `<img>` a descriptive `alt`.
- Make tap targets at least 44×44 px, with a visible `:focus-visible` outline.
- Text must meet WCAG AA contrast (4.5:1).
- Keep `<html lang>` in sync with the language shown.

## Specs workflow

Each feature has its own folder, `specs/<feature>/`, containing:

1. `<feature>.feature`: the user story, in Gherkin. Write this first.
2. `spec.md`: the technical specification. It maps every scenario to the code that satisfies it. It doesn't repeat what's in this file, and has no status, plans, open questions or test checklists. A spec that builds on another one links to it and describes only what changes.

When the user asks to see an example first, make it in a temporary folder outside the repo, with real data, and show a picture of it. Write the story and the spec after the user agrees.

`specs/start/` is the first feature, and the base the others build on.

## Testing

The tests use [Playwright](https://playwright.dev/) and need Node.js LTS.

```
npm ci                           # first time, and when package-lock.json changes
npx playwright install chromium webkit  # first time, and when Playwright is updated
npm test                         # all tests in Chromium, on a desktop and on a 320 px wide phone, and the main ones in WebKit
npx playwright test --ui         # run and debug tests in a window
```

- Test **only the most important scenarios**: one per `.feature` file, its main path, or two when a second one protects something that breaks easily. Name each test after its scenario, with the same steps and values. A Scenario Outline is one test, with a `test.step()` per example. The other scenarios are checked by hand, as in the new feature workflow. `specs/europe/europe.feature`, `specs/americas/americas.feature`, `specs/africa/africa.feature`, `specs/asia/asia.feature` and `specs/oceania/oceania.feature` have no test file: don't add tests for each new country.
- WebKit, the engine of Safari, runs only the tests of offline use, updates and Learn (`testMatch` in `playwright.config.js`), as an iPhone. On Linux it needs system libraries: `npx playwright install --with-deps webkit`.
- WebKit in Playwright isn't Safari on an iPhone. After a change to `sw.js`, `js/pwa.js` or `js/version.js`, check by hand on a real iPhone, in Safari and in the app on the home screen, that the app opens in airplane mode and that a new version is installed by itself and with **Check for updates**.
- To test a lost connection or another version of a file, use `siteTest` from `tests/helpers.js`, which gives the test a server of its own (`site.stop()`, `site.answer()`). Don't use `context.route()` or `context.setOffline()` for this: only in Chromium do they reach the requests of the service worker.
- Find elements by their ids. Write expected values out instead of importing them from `js/`, so wrong data makes a test fail.
- `tests/countries.spec.js` has no story: it checks the data and the files of every country at once, without opening their cards. A missing, broken or left over flag, map or photo makes it fail. The other tests visit only a few countries, and never all of them.
- To look at a country, open its card with `openCountry()`, in `tests/helpers.js`, which uses the search. Moving forward card by card makes a test slow. `openCountry()` shows the front of the card.
- `npm test` starts its own server, which serves the repo under `/flageeks/` like Pages does. Live Server isn't needed. The port depends on the folder (`tests/port.js`), so several worktrees can run their tests at the same time. In one folder, run them once at a time, or give each run its own port and results folder, for example to split them in three: `PORT=24101 npm test -- --shard=1/3 --workers=1 --output=test-results/1`.
- GitHub Actions runs the tests on every push, on any branch. On `main`, a failed test stops the deployment. Pushes that only change `.claude/`, `specs/` or Markdown files start no run, so a pull request with only those changes has no tests to wait for.

## Working in several sessions

Several Claude Code sessions can work on this repo at the same time. Each one that changes files works in its own git worktree, in `.claude/worktrees/<name>/`, on its own branch. The main checkout (the repository root) stays on `main`, and no session edits files, switches branches or commits there. Sessions that only read don't need a worktree.

**Start**

1. Create the worktree with the `EnterWorktree` tool, or start the session with `claude --worktree <name>`. If the session is already in a worktree, use that one.
2. Bring it up to date: `git fetch origin`, then `git merge --ff-only origin/main`.
3. Name the branch after the work: `git branch -m <type>/<name>`, for example `feat/quiz`.

**Work**

- Run git only in your own worktree. Never touch the worktree or the branch of another session.
- Don't use `git stash`: all worktrees share one stash. Make a temporary commit on your branch instead.
- Don't run `npm ci` in a worktree: it uses the `node_modules/` of the main checkout. Only when the branch changes `package-lock.json`, run it in the worktree, so that the other sessions keep their packages.
- In a Linux sandbox, `npm test` can say `playwright: not found`, because `node_modules/` has no command links there. From a worktree, run `node ../../../node_modules/@playwright/test/cli.js test` instead, with the same options.
- In a Linux sandbox, add `--output="$(mktemp -d)"` to the test command, so that the results go to the disk of the sandbox. The repo is on a slow mount there, and saving the traces to `test-results/` makes the longest tests time out.
- When several sessions test at the same time, a test can time out only because the computer is busy. Run `npm test -- --workers=2` then, and repeat a test that timed out before looking for a bug.
- `node tests/server.js` serves the worktree and prints its address. With Live Server open on the main checkout, a worktree is at `http://127.0.0.1:5500/.claude/worktrees/<name>/`.

**Pull request:** every change reaches `main` through one. When the user asks to commit the work or to open the pull request:

1. Commit it, push the branch with `git push -u origin <branch>`, and open the pull request with `gh pr create --base main --title "<title>" --body-file <file>`, with the file in a temporary folder outside the repo.
   - **Title:** like a commit message, for example `feat(quiz): choose the continent of the flags`.
   - **Body:** the first line is always the link to the issue that is being worked on: `- Closes #<number>`. As an item of a list, GitHub shows it with the title of the issue. Leave it out only when the work has no issue. Then write what changes for the people who use the app, how it was tested, and what wasn't checked. Pull requests are public, so leave out private data.
   - **Screenshots:** they go on the issue, as in "Screenshots on the issue" below.
2. Wait for the tests with `gh pr checks <number> --watch`. If they fail, correct the problem on the branch and push it again.
3. Give the user the link and the result of the tests, and wait for their review. Make the changes they ask for as new commits on the same branch.

**Screenshots on the issue:** when the work changes something that people can see, always add its screenshots to the issue, in a comment, without asking. Do it when the user has to review a design, and again with the finished app, before opening the pull request. Run this from the worktree, with the pictures and the text in a temporary folder outside the repo:

```
gh issue comment <number> --body-file <folder>/comment.md --attach <folder>/home.png --attach <folder>/window.png
```

- In the text, say whether the pictures are of a prototype or of the finished app, and place each one with a description: `![Home page with the profile button](./home.png)`. `gh` uploads the files and changes the paths.
- When the design changes, add a new comment with the new pictures, and leave the previous ones.
- Issues are public: use made-up names and progress, never those of a real person.
- Check that the comment shows the pictures. If they can't be uploaded, tell the user. Never commit them to the repo instead.

Never use the merge button of GitHub or `gh pr merge`: they publish the site without the checks and the tag of `tools/publish.js`. That script merges the branch itself, and GitHub then marks the pull request as merged.

**Merge**, only when the user asks, because every push to `main` publishes the site. The tests of the pull request must have passed. Every merge has a new version: set it on the branch first, as in "Versions", and push the branch, so that the pull request has it too. Then, from the worktree, with everything committed:

```
node tools/publish.js              # merges, tests, pushes, waits for the site and tags
node tools/publish.js --workers=2  # the options go to the tests
```

The script stops with a message at the first step that fails, and always goes back to the branch. Before the push, nothing is published: correct the problem on the branch, commit it, push the branch and run the script again.

- **The number is used, or the push is rejected:** another session merged first. Raise the version on the branch, if that session has used the number. Never force the push.
- **Conflicts:** run `git merge origin/main` on the branch and solve them there. Keep the changes of both sides, and ask the user when they contradict each other. Then check that the data of both sides is still in `js/countries.js`, and work out the counts in `tests/pwa.spec.js` again.
- **It stops after the push:** `main` is published, but the version has no tag yet. If the site doesn't show the version, look at the run in GitHub Actions. Run the script again, without new commits on the branch: it does only the steps that are left.

Afterwards, check the change on the live site, and that the pull request is marked as merged. Then the user updates the main checkout with `git pull --ff-only`.

**Clean up**, after the merge: remove only your own worktree, with the `ExitWorktree` tool, or with `git worktree remove <path>` and `git branch -d <branch>` from the main checkout. Don't use `--force`: if git refuses, there is work that isn't saved. The exception is `git branch -d` when only the main checkout is behind: run `git branch -u origin/main <branch>` first, so that git compares the branch with the published `main`. Don't run `git worktree prune`: on Windows, git can't find the worktrees that were made in a Linux sandbox, and would forget them.

## Report your status

Tell the web app what you are doing by running `agents-dashboard report --status <status> "<note>"`:

- `working`: when you start on a request, and each time you reach a milestone.
- `waiting`: just before you ask the user something you need answered to continue.
- `review`: just before you end your turn with something the user has to review, such as a pull request or a design.
- `done`: just before your final message, once nothing is left to do. If there is a pull request, only when it is merged and online.

Do this for every request, even short ones. Run it on its own, never joined with other commands, or it will need permission. Make the note specific: name the branch, pull request or part of the app, such as "Merging feat/new-cart into main" and not "Merging". Keep it under 100 characters, and leave out code, secrets and full paths. Sub-agents don't report. If a report fails, carry on.

## Versions

The home screen shows the version of the app and the date it was published. The version, the date and the git tag always go together: a tag is never made without updating the home screen first. **Every change gets a new version:** each merge to `main` publishes one, without the user having to ask for it. Several commits merged together share one version.

**Number:** [Semantic Versioning](https://semver.org/), `MAJOR.MINOR.PATCH`, with a `v` before it in the tag only (`0.3.0` in the app, tag `v0.3.0`). Look at the commits since the last tag, `git log --no-merges $(git describe --tags --abbrev=0)..HEAD`, and raise the highest that applies, setting the ones after it to 0:

- **MAJOR:** `1.0.0` when the user decides that the app is complete, and later for a change that breaks how people already use it.
- **MINOR:** there is at least one `feat`.
- **PATCH:** everything else, such as fixes, corrected data, style changes, tests and documentation.

`v0.2` was made before this rule, and stays as it is.

**Publish:**

1. On the branch, add the new version at the top of `VERSIONS` in `js/versions.js`: the number, the day it is published, as `YYYY-MM-DD`, and in `news` the changes that people can notice, in English and Spanish, as in "News" below. Put the same number and date in `specs/version/version.feature`, `specs/version/spec.md` and `tests/version.spec.js`. If the merge is on a later day, change the date first.
2. Commit it on its own: `chore(release): version 0.3.0`.
3. Run `node tools/publish.js`, as in "Merge". It merges the branch into `main`, runs all the tests on the result, pushes it, waits until the site shows the new version and date, and tags the merge commit. The message of the tag has the English texts of `news`.

**News:** the app installs every version by itself, **Check for updates** finds every version, and **What's new** lists only those with `news`. So:

- **A fix that people need always has a line in `news`,** even if most of them would not notice the problem: an error, wrong data or security. For example, "The capital of a country was wrong, and is now correct".
- **Leave `news` out** only when nothing changes for the people who use the app, such as a version with only tests, documentation or tools. For example, `0.24.1` only added the script that publishes a version. Then the app doesn't list the version.

**Tags:** always annotated (`-a`), and only on commits of `main` that are published. The script makes them: don't make them by hand. Never move, reuse or delete a tag that is pushed: if a version is wrong, fix it and publish the next PATCH.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<optional scope>): <description>`

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

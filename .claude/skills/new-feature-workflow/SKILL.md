---
name: new-feature-workflow
description: Step-by-step workflow for building a feature in this project, from GitHub issue and linked branch to Gherkin user story, technical spec, screenshots, user review, build, run and tests. Use whenever the user asks to add, create or build a new feature, or to change how an existing feature behaves. Not for typos, docs-only edits or small fixes that don't change behaviour.
argument-hint: <feature description>
---

# New feature workflow

Feature requested: $ARGUMENTS

If that line is empty, take the feature from the conversation. If it still isn't clear, ask what to build.

Do the steps in order and don't skip any. `AGENTS.md` has the project's rules for code, specs, accessibility and commits: follow them in every step. Commit, push or merge only when the user asks. The issue, its status, its linked branch and the comments with its screenshots, in steps 1, 2, 6 and 9, are the exception: create or change them without asking.

## 1. Create the issue on GitHub

1. If the user gave an issue, use that one. If not, look for an open one about the same feature with `gh issue list`, and use it if there is one.
2. Otherwise, create it: `gh issue create --title "<title>" --label enhancement --body-file <file>`, with the file in a temporary folder outside the repo.
   - **Title:** a descriptive name that says what people will be able to do, in English and without a type before it, for example "Choose the continent of the flags in the quiz".
   - **Body:** why the feature is needed, what is proposed, and a "Done when" list. Issues are public, so leave out private data.
3. Set its status to **In progress**, so that GitHub counts it as active while you work on it. Check that the answer is `In progress`:

   ```
   gh api -X PATCH repos/{owner}/{repo}/issues/<number> -f status="In progress" -q .status.name
   ```

   The merge closes the issue, and GitHub then changes the status by itself. If the work stops without a merge, set it back to `Backlog`.
4. Tell the user the number, the title and the link of the issue.

If GitHub can't be reached, say so, continue without an issue, and create and link it when the connection is back.

## 2. Create a worktree and a branch linked to the issue

1. Run `git status`. If there are uncommitted changes, ask the user what to do with them first: a new worktree doesn't include them.
2. Follow "Start" in "Working in several sessions" in `AGENTS.md`: enter a worktree, update it from `origin/main`, but name its branch as in the next point. If GitHub can't be reached, say so and continue from local `main`, with the branch `feat/<feature-name>`.
3. Create the branch on GitHub, linked to the issue, and give the branch of the worktree the same name, `feat/issue-<number>-<short-title>`, in kebab-case:

   ```
   gh issue develop <number> --name <branch> --base main
   git fetch origin
   git branch -m <branch>
   git branch -u origin/<branch>
   ```

4. Check that `gh issue develop --list <number>` shows the branch.

Never build on `main`, and never switch branches in the main checkout: other sessions use it, and every push to `main` publishes the live site.

## 3. Review the existing user stories

Read every `specs/**/*.feature` file. Note which scenarios the request touches, repeats or contradicts.

## 4. Update or create the user story

- **Update an existing story** if the request changes or extends behaviour that it already describes. Edit that `.feature` file, and change or remove any scenario that is no longer true.
- **Create a new story** if it is an entirely new feature: `specs/<feature-name>/<feature-name>.feature`.

Tell the user which one you chose and why. If both are reasonable, ask.

Write the story in Gherkin:

- Start with `Feature:` and the "As a / I want / So that" lines.
- Describe what the user sees and does, not ids, functions or files.
- Give each scenario one behaviour, with concrete example values. Cover edge cases as well as the main path.
- Check facts such as capitals and populations against a source. Never write them from memory.

## 5. Write the technical specification

From the story, create or update `specs/<feature-name>/spec.md`, in the same folder as the story. Follow "Specs workflow" in `AGENTS.md`, and use `specs/start/spec.md` as the model for structure and level of detail.

Every scenario must appear in the scenario mapping table.

## 6. Generate screenshots

Show the user what the feature will look like before they approve it. There is no app code yet, so make the pictures from a prototype:

1. Copy the app to a temporary folder outside the repo, and build a quick version of the feature there, with real data. Never prototype in the worktree. The prototype is only for the pictures: don't reuse it as the finished code.
2. Serve the copy and take the screenshots in a real browser, at a phone width (320 px) and a desktop width. Show each new or changed screen or state in the story. Add the dark theme or Spanish when the feature looks different there.
3. Look at every picture. If something is wrong, fix the prototype and take it again. If the pictures show that the story or the spec is wrong, update them too.
4. Add the pictures to the issue, saying that they come from a prototype, as in "Screenshots on the issue" in `AGENTS.md`.

Keep the screenshots outside the repo, because every file in it is published. If the feature changes nothing the user can see, skip this step and say so in the review. If no browser is available, say so too, and don't present anything else as a screenshot.

## 7. Ask the user to review

**Stop here.** Show the screenshots, saying that they come from a prototype, and give the link of the issue, which has them too. Give the paths of the story and the spec, inside the worktree so the user can open them, a short summary, and any decision you made that the user didn't ask for. Ask them to approve or request changes, then end your turn.

- Don't write any app code in the worktree until the user clearly approves.
- If they ask for changes, update the story, the spec and the screenshots together, add the new screenshots to the issue, and ask for review again.

## 8. Build

Implement what the approved spec says, and nothing more. The result must look like the approved screenshots. If the spec turns out to be wrong or incomplete, update it and tell the user. If the change affects what the user sees or does, ask first.

## 9. Run

Serve the app from the worktree with `node tests/server.js`, and go through it in a real browser at the address it prints. Stop the server before running the tests, because they use the same port. In the browser:

- Walk through every scenario in the story, and the existing stories the change could affect.
- Check a phone width (320 px) and a desktop width.
- Check that the console has no errors and that no file returns 404.

Fix what fails and run it again. If no browser is available, say so. Don't claim that it works. Ask the user to try it with Live Server, at the worktree's address given in "Working in several sessions" in `AGENTS.md`.

When everything works, take the screenshots again, now of the finished app, and add them to the issue, as in "Screenshots on the issue" in `AGENTS.md`.

## 10. Create tests from the user story

1. Write a test only for the most important scenarios, as "Testing" in `AGENTS.md` says. Name each one after its scenario, with the same steps and values. Find elements by the ids in the spec.
2. Use the project's existing test setup. If there is none, propose one and ask before adding it, because `AGENTS.md` doesn't allow dependencies. Once it's agreed, update the "Testing" section of `AGENTS.md`.
3. Run the whole suite in the worktree, and check that each new test can fail: break the behaviour briefly, see the test fail, then restore it.

## Finish

Report what was built, the test results, anything not checked, the files changed, and the branch and worktree they are in. Suggest a commit message, with `Closes #<number>` in its body so that the merge closes the issue, and ask whether to commit.

When the user asks to open the pull request, follow "Pull request" in "Working in several sessions" in `AGENTS.md`. Its first line is always the link to the issue.

When the user asks to merge, follow "Merge" in "Working in several sessions" in `AGENTS.md`, then "Clean up". Keep the worktree until the work is merged.

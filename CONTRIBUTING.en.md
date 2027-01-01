# Contributing to the Next.js starter

[Français](CONTRIBUTING.md) · **English**

We welcome fixes, examples and documentation improvements. You can contribute in English or French. A clear issue report is a useful contribution on its own.

## 1. Start with an issue

Check the [existing issues](https://github.com/Daikozi/starter/issues). If someone has already reported the problem, add any relevant details and let them know you would like to work on it. Otherwise, [open an issue](https://github.com/Daikozi/starter/issues/new/choose).

- **Bug** — Include steps to reproduce it, the expected and actual results, and the versions you used.
- **Feature** — Describe the problem, give a use case and explain how to verify the result. Discuss architectural changes before starting implementation.
- **Documentation** — Link to the page and identify the passage that needs clarification.

Keep secrets, personal data and details that could be used to exploit a vulnerability out of public issues.

## 2. Name your contribution

Use the issue number assigned by GitHub in the upstream repository. For issue **#42**, the identifier is **ST-42**, even if GitHub gives the pull request a different number.

| Item                                  | Example              |
| ------------------------------------- | -------------------- |
| Issue title after creation            | `[ST-42] Add search` |
| Branch                                | `st-42`              |
| First commit and pull request title   | `[ST-42] Add search` |
| Closing keyword in the PR description | `Closes #42`         |

If you cannot rename the issue, add the prefix to its title when writing the first commit and pull request. Later commits can describe individual changes.

## 3. Prepare your branch

If you do not have write access, [create a fork](https://github.com/Daikozi/starter/fork). Replace `YOUR-USERNAME` with your GitHub username and `42` with the issue number.

```bash
git clone https://github.com/YOUR-USERNAME/starter.git
cd starter
git remote add upstream https://github.com/Daikozi/starter.git
git fetch upstream
git switch --no-track -c st-42 upstream/main
```

If you have write access to the upstream repository, run `git fetch origin` followed by `git switch --no-track -c st-42 origin/main` in your local clone.

Follow the [setup instructions in the README](README.en.md#getting-started), then start the app.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## 4. Check your changes

### Git hooks

On a fresh clone, pnpm activates Husky. Check that `git config --get core.hooksPath` returns `.husky/_`. If hooks are missing, run `pnpm run prepare`. If only VS Code fails, check that its Git environment can find Node.js. You can initialize your version manager in `~/.config/husky/init.sh`.

### Local review

- Keep the PR focused on the issue. Use pnpm and include `pnpm-lock.yaml` when dependencies change.
- When editing a bilingual page, update both versions.
- Explain how to reproduce the behavior you fixed. Add an automated test if the project already has suitable tooling.

Before your first commit, review changed and new files in the VS Code **Source Control** panel. If you use a coding agent, it must wait for your explicit approval before each commit, as described in [AGENTS.md](AGENTS.md).

```bash
pnpm validate
pnpm build
```

## 5. Open a pull request

Once you have committed your changes, publish your branch with `git push -u origin st-42`. Open a PR targeting `Daikozi/starter:main`. Summarize your changes and list what you verified and any limitations. For visual changes, include a screenshot if it helps reviewers.

If the PR completes the issue, write `Closes #42` in the PR description. For partial work, use `Refs #42` to keep the issue open.

Review, testing and validation happen **before merging**. The `validate-and-build` check must pass on an up-to-date branch. For this starter, merging into `main` completes delivery. GitHub closes the issue linked with `Closes` and moves its card to **Terminé** (Done). You can contribute without access to the private Kanban board.

## License

Only submit work you have the right to share under the [project’s MIT License](LICENSE). For third-party code, credit the source in your PR and retain the required notices.

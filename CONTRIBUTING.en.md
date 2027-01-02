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

| Item                                  | Example                    |
| ------------------------------------- | -------------------------- |
| Issue title after creation            | `[ST-42] Add search`       |
| Branch                                | `st-42`                    |
| First commit, PR and squash title     | `feat: [ST-42] Add search` |
| Closing keyword in the PR description | `Closes #42`               |

Place the change type before the full issue title. If you cannot rename the issue, add its identifier yourself when writing the commit and PR titles.

- Use `fix:` for a bug fix, `feat:` for a compatible feature and `feat!:` for a breaking change. Explain how to migrate in the PR for a breaking change.
- For changes without release impact, use `docs:`, `chore:`, `test:`, `ci:` or `refactor:`.

On `st-N`, the `commit-msg` hook checks the first commit offline for a valid type, matching issue number and nonempty title. It skips merge commits and allows free-form follow-up messages. CI also checks the PR title, including edits.

During review, compare the title with the issue and check that the type reflects the whole contribution. Use the reviewed PR title when squash merging. [Release Please](docs/release-please.en.md) reads the message that lands on `main`.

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
pnpm secrets:install
pnpm dev
```

## 4. Check your changes

### Git hooks

On a fresh clone, pnpm activates Husky. Check that `git config --get core.hooksPath` returns `.husky/_`. If hooks are missing, run `pnpm run prepare`. If only VS Code fails, check that its Git environment can find Node.js. You can initialize your version manager in `~/.config/husky/init.sh`.

- **Before a commit**, Gitleaks scans staged changes. Then lint-staged runs ESLint and Prettier on JS, TS and TSX files and Prettier on Markdown, JSON, CSS and YAML files. Gitleaks checks the index again after fixes. Review the result with `git diff --cached` if a check fails.
- **Before a push**, Gitleaks scans each outgoing commit range. For a new branch or an unknown remote tip, it scans all history reachable from the local ref. For a shallow clone, run `git fetch --unshallow` first.
  Knip then checks the working tree, including uncommitted changes. If it blocks the push, run `pnpm knip` to reproduce the findings. CI repeats the check on the pushed code.

### Secrets

`pnpm secrets:install` downloads the Gitleaks version pinned in [the script](scripts/gitleaks.js), verifies the SHA-256 checksum and uses `tar` to extract the binary into the local `node_modules` cache. Run it again after clearing the cache or changing versions. `pnpm secrets:check` scans only staged changes without modifying them.

If a check flags a secret, remove it from the index and **every affected commit** before retrying. If it was exposed, revoke it immediately with the provider, generate a replacement and notify maintainers privately. Keep sensitive values out of issues.

Local hooks can be disabled and no scanner detects every secret. CI also scans PR commits and pushes to `main`. Keep secrets in local files ignored by Git and reserve `NEXT_PUBLIC_*` for public data.

### Local review

- Keep the PR focused on the issue. Use pnpm and include `pnpm-lock.yaml` when dependencies change.
- When editing a bilingual page, update both versions.
- Explain how to reproduce the behavior you fixed. Add an automated test if the project already has suitable tooling.

Before your first commit, review changed and new files in the VS Code **Source Control** panel. If you use a coding agent, it must wait for your explicit approval before each commit, as described in [AGENTS.md](AGENTS.md).

Install Chromium with `pnpm exec playwright install chromium` and make sure port 3100 is free. Before each PR, run [`pnpm run check`](README.en.md#check-a-branch-before-a-pr). Fix the first reported error and rerun the command until it succeeds.

## 5. Open a pull request

Once you have committed your changes, publish your branch with `git push -u origin st-42`. Open a PR targeting `Daikozi/starter:main`. Summarize your changes and list what you verified and any limitations. For visual changes, include a screenshot if it helps reviewers.

If the PR completes the issue, write `Closes #42` in the PR description. For partial work, use `Refs #42` to keep the issue open.

Review, testing and validation happen **before merging**. The `validate-and-build` check must pass on an up-to-date branch. For this starter, merging into `main` completes delivery. GitHub closes the issue linked with `Closes` and moves its card to **Terminé** (Done). You can contribute without access to the private Kanban board.

## License

Only submit work you have the right to share under the [project’s MIT License](LICENSE). For third-party code, credit the source in your PR and retain the required notices.

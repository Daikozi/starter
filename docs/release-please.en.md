# Releases and changelog

[Français](release-please.md) · [Contribution guide](../CONTRIBUTING.en.md)

[Release Please](https://github.com/googleapis/release-please-action) calculates the next starter version from commits merged into `main`. Teams that have copied the repository can use the release notes to decide which changes to adopt.

## Choose a type

On a `st-N` branch, keep the issue title after the type. The first commit, PR and squash commit use the same convention. Each example starts independently from `0.1.0`.

| Title                                     | Impact             | Proposed version |
| ----------------------------------------- | ------------------ | ---------------- |
| `fix: [ST-42] Fix the CI cache`           | Patch              | `0.1.1`          |
| `feat: [ST-42] Add a coverage report`     | Compatible feature | `0.2.0`          |
| `feat!: [ST-42] Replace a public command` | Breaking change    | `1.0.0`          |
| `docs: [ST-42] Clarify setup`             | Documentation only | None             |

The highest impact wins when several PRs are released together. Explain migration steps in the PR for a breaking change. To include them in the release notes, also add a `BREAKING CHANGE: …` footer to the squash commit after a blank line.

## Publish after review

1. Squash merge the contribution using the reviewed title. Check GitHub’s proposed commit message, especially if the title changed during review.
2. On each push to `main`, the [release workflow](../.github/workflows/release-please.yml) opens or updates a release PR when needed. It updates `package.json`, [the manifest](../.release-please-manifest.json) and `CHANGELOG.md`. The generated changelog keeps the format produced by Release Please.
3. Review the version number and release notes, especially migration steps. Keep the bot’s title, branch and labels intact. If GitHub displays **Approve workflows to run**, authorize CI. Wait for `validate-and-build` on an up-to-date branch.
4. **Merging the release PR triggers publication.** The workflow creates the `vX.Y.Z` tag and GitHub release. The package stays private and the workflow never publishes to npm.

## Repository setup

The [configuration](../release-please-config.json) uses the Node strategy. The manifest supplies the starting version even without an existing tag. For the first release, `bootstrap-sha` excludes all history up to and including that commit. Without an initial tag, the first changelog comparison link may point to a missing reference.

For a new repository, initialize the manifest with the version in `package.json`. Remove `bootstrap-sha` to include the full history or replace it with the SHA immediately before the first change to release. Remove it after the first release.

The workflow uses `GITHUB_TOKEN`. Under **Settings → Actions → General → Workflow permissions**, allow [GitHub Actions to create and approve pull requests](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository). Keep default permissions read-only. Only the release job requests write access to contents, issues and pull requests. It never approves or merges PRs.

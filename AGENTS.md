## Commit approval

**Never create or amend a commit without the user's explicit approval for that commit.**
This applies to every branch, including follow-up fixes, automated commits and commits made through GitHub.
An implementation request, a passing check or approval of a previous commit does not grant permission.

Leave your changes unstaged for review in VS Code. Preserve any changes the user already staged.
Report the branch, files, checks and proposed commit message, then wait for approval.
After approval, stage only the reviewed changes. If the scope changes, get approval again.
Permission to commit does not authorize pushing, opening a PR or merging.

## Package manager

Use pnpm for dependencies and scripts. Keep `pnpm-lock.yaml` as the only lockfile.

## Public project

Describe this starter on its own terms. Keep internal project names, employer names and references
to prior work out of repository files, branch names, commits, issues and pull requests.
If third-party code requires attribution, flag it for review before including it.

## GitHub workflow

For changes to `Daikozi/starter`, track the work in [Starter · Kanban](https://github.com/users/Daikozi/projects/2/views/1).
When reusing this starter in a different repository, use that repository's issues and project.

1. Before making a change, find the issue for the request or create one with the goal and acceptance criteria.
   Reuse the same issue for follow-up work. Read-only questions do not need tickets.
2. Prefix the issue title with `[ST-N]`, using the actual GitHub issue number after creation.
   Confirm it appears in the project and move it to **En développement** when work starts.
3. For repository changes, branch from up-to-date `main` as `st-N`. Never push directly to `main`.
   Use the full issue title for the first commit and the pull request. Keep later commits descriptive.
4. Verify the change, move the issue to **En revue** and confirm its position before the local review.
   Follow the commit approval rule above. For settings-only work, record the result on the issue without an empty PR.
5. When authorized to publish, push the ticket branch and open a PR to `main` with a summary and check results.
   Include `Closes #N` in the PR body for each issue the PR completes. Use `Refs #N` only for partial work.
6. For this starter, move the ticket to **En test** for testing and **En validation** for final review before merging.
   Check the acceptance criteria and required CI. Merge only with explicit user approval.
7. Merging into `main` completes delivery for this starter. Verify that GitHub closed the linked issue and moved
   its card to **Terminé**. Moving a card alone does not close an issue. For settings-only work without a PR,
   close the issue as completed after validation. For applications with a separate deployment, follow their release policy.

## Continuous integration

Run independent checks in parallel. The `production` job builds only after all prerequisites pass
and runs Playwright against that build. Give every required step an `id` and place it before
`*require-steps` so skipped steps fail the job.
List every required job as a direct dependency of `validate-and-build`. Keep its `always()` condition
and its name aligned with `.github/main.ruleset.json` and GitHub's active ruleset.
For workflow changes, check both pull requests and pushes to `main` as described in the README.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

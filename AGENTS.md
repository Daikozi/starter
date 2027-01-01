## Package manager

Use pnpm for dependencies and scripts. Keep `pnpm-lock.yaml` as the only lockfile.

## GitHub workflow

For changes to `Daikozi/starter`, track the work in [Starter · Kanban](https://github.com/users/Daikozi/projects/2/views/1).
When reusing this starter in a different repository, use that repository's issues and project.

1. Before making a change, find the issue for the request or create one with the goal and acceptance criteria.
   Reuse the same issue for follow-up work. Read-only questions do not need tickets.
2. Prefix the issue title with `[ST-N]`, using the actual GitHub issue number after creation.
   Confirm it appears in the project and move it to **En développement** when work starts.
3. For repository changes, branch from up-to-date `main` as `st-N`. Never push directly to `main`.
   Use the full issue title for the first commit and the pull request. Keep later commits descriptive.
4. Verify the change. Open a PR to `main` with `Refs #N`, a summary and verification results.
   Avoid closing keywords so the issue stays open through testing and validation.
   For settings-only work, record the result on the issue without an empty PR.
5. Move the issue to **En revue** and verify its position. Report the issue, PR and CI status.
   Leave merging, validation and production for explicit follow-up. Respect requests to keep work local.

## Future CI work

The current GitHub Actions workflow intentionally uses one `validate-and-build` job.
When expanding CI, use the pipeline in Mon espace collectivité (`.gitlab-ci.yml`) as a reference.
Split validation, testing and production builds into distinct jobs. Run independent checks in parallel
and gate the build on successful validation and tests. Include unit and end-to-end tests as they become available.
Keep the required status checks in `.github/main.ruleset.json` and GitHub aligned with the workflow.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

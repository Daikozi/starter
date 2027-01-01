## Package manager

Use pnpm for dependencies and scripts. Keep `pnpm-lock.yaml` as the only lockfile.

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

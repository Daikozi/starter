## Commit approval

**Never create or amend a commit without the user's explicit approval for that commit.**
This applies to every branch, including follow-up fixes, automated commits and commits made through GitHub.
The approved Release Please workflow may maintain its own release PR automatically. This does
not authorize agents to commit, approve or merge that PR on the user's behalf.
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
   Prefix the full issue title with the release type for the first commit, PR and squash title.
   Use `fix: [ST-42] ...` for a patch, `feat: [ST-42] ...` for a minor release and
   `feat!: [ST-42] ...` for a breaking change. Document migration steps for breaking changes.
   Use `docs:`, `chore:`, `ci:`, `test:` or `refactor:` for changes without release impact.
   Keep follow-up commits descriptive. Check the PR title against the whole change before squash merging.
4. Verify the change, move the issue to **En revue** and confirm its position before the local review.
   Follow the commit approval rule above. For settings-only work, record the result on the issue without an empty PR.
5. When authorized to publish, push the ticket branch and open a PR to `main` with a summary and check results.
   Include `Closes #N` in the PR body for each issue the PR completes. Use `Refs #N` only for partial work.
6. For this starter, move the ticket to **En test** for testing and **En validation** for final review before merging.
   Check the acceptance criteria and required CI. Merge only with explicit user approval.
7. Merging into `main` completes delivery for this starter. Verify that GitHub closed the linked issue and moved
   its card to **Terminé**. Moving a card alone does not close an issue. For settings-only work without a PR,
   close the issue as completed after validation. For applications with a separate deployment, follow their release policy.

Release Please manages its own branch, release PR title, labels, changelog and version files.
Keep its generated metadata intact. Review the release diff and required CI before asking for
explicit permission to merge. That merge triggers the Git tag and GitHub release. See
[release instructions](docs/release-please.en.md). Renovate keeps its own branch and title conventions.

## React components

For a new component, run `pnpm component <category> <Name>` from the repository root.
Add `--styles`, `--schema` or `--utils` only when needed. Adapt the generated example to the actual UI.
For every new or changed component, use one PascalCase folder per component under
`components/<category>/<Name>/`. Choose the category by responsibility.

| Category          | Responsibility                                                   | Storybook group |
| ----------------- | ---------------------------------------------------------------- | --------------- |
| `designSystem`    | Reusable UI primitives with no business logic                    | Design System   |
| `presentationals` | Render data from props and report interactions through callbacks | Presentationals |
| `container`       | Coordinate application state, requests, mutations and forms      | Container       |
| `pages`           | Compose a complete screen for a Next.js route                    | Pages           |

Components may import from their own category and those above it in the table.
Use `./` within the folder and `@/` elsewhere. Keep routing, metadata and framework entry points
in `app/`. Render or re-export the screen from `components/pages/` in the route.

- Always include `Name.tsx`, `Name.stories.tsx`, `Name.test.tsx` and `Name.content.ts` (or `.content.tsx` for JSX).
  Keep user-facing copy in the content file. Give the story the title `<Storybook group>/<Name>`.
- Add `Name.styles.ts` when styles need a separate file. Extract validation into `Name.schema.ts` and helpers
  into `Name.utils.ts` or `Name.utils.tsx` when they make the component easier to read.

For shadcn/ui, follow the [import procedure](README.en.md#import-a-shadcnui-component).
Preview changes with `pnpm exec shadcn add <name> --dry-run` and check for existing PascalCase folders.
Keep the implementation in `components/designSystem/Name/Name.tsx` with its stories, tests and content.
Update registry imports to use these paths. Never overwrite an existing component or leave a second copy.

## Component tests

Use Storybook CSF 4 for every story. Import `preview` from `@/.storybook/preview`, create the component
metadata with `preview.meta({ title, component, ... })` and export each scenario with `meta.story(...)`.
Keep the metadata local. See [Home.stories.tsx](components/pages/Home/Home.stories.tsx).

Define each UI scenario in the stories first. Import the named stories in the colocated Vitest test
and call `await Story.run()` to apply the shared preview, including the Next.js router loaders.
Never import the component directly into its test or recreate it in a test fixture.
For example, in `Home.test.tsx` use the following pattern.

```tsx
import { screen } from '@testing-library/react'

import { Default } from './Home.stories'

it('shows the main content', async () => {
  await Default.run()
  expect(screen.getByRole('main')).toBeVisible()
})
```

Query by role and accessible name, use
`userEvent` for interactions and MSW for HTTP requests. Override story args only for test-specific behavior
such as an HTTP loader. Access merged arguments through `Story.composed.args`. Run `pnpm test:storybook`
to check the stories and their accessibility in Chromium. Pure functions and API tests can import their subjects directly. Use Playwright
for full routes and async Server Components.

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

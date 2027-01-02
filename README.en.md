# Next.js Starter

[Français](README.md) · **English**

**[Daikozi/starter](https://github.com/Daikozi/starter) is a public project** for starting a Next.js app with a reproducible development environment, shared coding conventions and automated dependency updates.

The home page is deliberately minimal. The starter includes the App Router, TypeScript in strict mode, Tailwind CSS and Turbopack. It also comes with [instructions for coding agents](AGENTS.md) and quality checks you can run from your first change.

[Getting started](#getting-started) · [Customization](#customization) · [Commands](#commands) · [Contributing](#contributing) · [CI and dependency updates](#ci-and-dependency-updates) · [License](#license)

## Getting started

To start an independent project, open [Use this template](https://github.com/Daikozi/starter/generate), choose the owner, name and visibility, then create the repository from the default branch only. To contribute to this starter, follow the [contribution guide](CONTRIBUTING.en.md).

Clone **your new repository**. Replace `OWNER` and `PROJECT` with your own values.

```bash
git clone https://github.com/OWNER/PROJECT.git
cd PROJECT
```

Before your first merge into `main`, prepare these changes on a separate branch.

1. Update the name in [package.json](package.json), both READMEs, the contribution guides and [AGENTS.md](AGENTS.md). Replace links to `Daikozi/starter` and its Kanban board with your own.
2. Set the same initial version in `package.json` and [the manifest](.release-please-manifest.json) (for example `0.1.0`). Keep only a heading in `CHANGELOG.md`. If [the configuration](release-please-config.json) contains `bootstrap-sha`, remove it or use the initial commit SHA of your repository.
3. Configure [Release Please](docs/release-please.en.md), branch protection and the integrations you need in your repository. Verify CI before requiring the `validate-and-build` check.

Use the exact versions of **Node.js**, **npm** and **pnpm** listed under `engines` in [package.json](package.json). The [environment check](scripts/check-env.js) reports any version mismatch before you install dependencies or start the app.

- **With Volta**, the project automatically selects the required Node.js and npm versions when you enter the project directory.
- **With nvm**, run `nvm install` and then `nvm use` to load the Node.js version specified in [.nvmrc](.nvmrc).
- **For dependencies and scripts**, use pnpm. The `packageManager` field pins its version.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000/en](http://localhost:3000/en) and replace “Hello world!” in [Home.content.ts](components/pages/Home/Home.content.ts). The page updates automatically.

Before your first commit, run `pnpm secrets:install` to install Gitleaks in the project. The [Git hooks guide](CONTRIBUTING.en.md#git-hooks) describes the checks that run before commits and pushes.

## Customization

| To change…                           | Start with…                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Project name                         | The `name` field in [package.json](package.json)                                                  |
| Site title, description and language | [`app/[locale]/layout.tsx`](app/%5Blocale%5D/layout.tsx)                                          |
| Home page                            | [Home.tsx](components/pages/Home/Home.tsx) · [`app/[locale]/page.tsx`](app/%5Blocale%5D/page.tsx) |
| Global styles and Tailwind CSS       | [app/globals.css](app/globals.css)                                                                |
| Path aliases and import conventions  | [tsconfig.json](tsconfig.json), [ESLint](eslint.config.js) and [Prettier](.prettierrc)            |

The `@/` alias points to the project root. For files in the same directory, use a relative import such as `./Button`.
For internal links, import `Link` from [@/i18n/navigation](i18n/navigation.ts) to keep the current locale. ESLint blocks direct imports from `next/link`.

> [!NOTE]
> The GitHub repository is public. The `"private": true` field in `package.json` prevents accidental publication to npm.

### Environment variables

The starter runs and builds without an `.env` file or external services. To customize your setup, create `.env.local` from [`.env.example`](.env.example) in the project root.

```bash
test -e .env.local || cp .env.example .env.local
```

The command preserves an existing `.env.local` file. Add only the missing keys, edit your local values and restart Next.js. Git ignores all `.env*` files except the root template. Never put real credentials in the template.

[T3 Env](https://env.t3.gg/docs/nextjs) and Zod validate the variables when [next.config.ts](next.config.ts) loads. Empty strings count as missing values.

- **Browser** — Import `clientEnv` from [`@/env/client`](env/client.ts). The optional `NEXT_PUBLIC_APP_URL` accepts an HTTP or HTTPS URL without credentials. Values prefixed with `NEXT_PUBLIC_` are public and fixed at build time. Never use this prefix for secrets.
- **Server** — Import `serverEnv` from [`@/env/server`](env/server.ts). By default, `DATABASE_ENABLED` is `false` and `DATABASE_URL` is ignored. With `DATABASE_ENABLED=true`, supply a `postgres://` or `postgresql://` URL with a host. Validation checks the format without opening a connection.

If validation fails, correct the variable named in the error. The validation message never includes its value.

## Commands

| Command                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| `pnpm run doctor`      | Check tool versions, environment variables and enabled services             |
| `pnpm dev`             | Start the development server                                                |
| `pnpm storybook`       | Explore components in Storybook                                             |
| `pnpm test:storybook`  | Test stories and check accessibility in Chromium                            |
| `pnpm build:storybook` | Generate the static catalog in `storybook-static/`                          |
| `pnpm format`          | Format files and sort imports and Tailwind CSS classes                      |
| `pnpm format:check`    | Check formatting without changing files                                     |
| `pnpm lint`            | Run ESLint. Add `--fix` to apply available fixes                            |
| `pnpm knip`            | Find unused files, exports and dependencies                                 |
| `pnpm typecheck`       | Generate Next.js route types and run the TypeScript compiler to check types |
| `pnpm validate`        | Check formatting, lint rules, types and unused code                         |
| `pnpm run check`       | Run local checks before a PR                                                |
| `pnpm test`            | Run the unit and component tests once with Vitest                           |
| `pnpm test:coverage`   | Measure application code coverage with Vitest and V8                        |
| `pnpm test:watch`      | Rerun affected tests as files change                                        |
| `pnpm test:browser`    | Check date formats in Chromium                                              |
| `pnpm test:a11y`       | Check page accessibility with axe-core and Playwright                       |
| `pnpm test:visual`     | Publish Storybook to Chromatic for visual comparisons (token required)      |
| `pnpm test:e2e`        | Test the application in Chromium with Playwright                            |
| `pnpm test:e2e:debug`  | Step through a scenario in the Playwright Inspector                         |
| `pnpm build`           | Build the app for production                                                |
| `pnpm start`           | Serve the latest production build locally                                   |

### Diagnose the environment

After `pnpm install --frozen-lockfile`, run `pnpm run doctor` from the project root. It checks the Node.js, npm and pnpm versions, loads `.env*` files with the [Next.js environment loader](https://nextjs.org/docs/app/guides/environment-variables) and applies the T3 Env schemas. It defaults to development mode and respects `NODE_ENV` for production and tests.

With `DATABASE_ENABLED=true`, install the PostgreSQL client tools and make [`pg_isready`](https://www.postgresql.org/docs/current/app-pg-isready.html) available on your `PATH`. The check verifies that the server accepts connections at the host and port in `DATABASE_URL` (default port 5432). It does not forward credentials from the URL or verify passwords or migrations. If PostgreSQL is disabled, the check is skipped.

The command leaves project files untouched and never prints application variable values. It exits with `0` on success or `1` with a troubleshooting hint on failure. Run it again after correcting the problem.

### Find unused code

Run `pnpm knip` to find unused files, exports and dependencies without modifying the project. Knip also runs in `pnpm validate` and before each push, after Gitleaks. Findings block the local push. In CI, the `knip` job checks the code in the PR and blocks the production build and merge if it fails.

Knip discovers Next.js routes, stories, tests and scripts from project conventions and existing configuration files. If a file is loaded indirectly, check the entry points with `pnpm knip --debug` before proposing its removal in a separate PR.

### Organize components

Give each component its own folder under `components/`. Choose a category by responsibility.

| Folder             | Responsibility                           | Example                                                  |
| ------------------ | ---------------------------------------- | -------------------------------------------------------- |
| `designSystem/`    | Reusable UI primitives                   | [ToggleButton](components/designSystem/ToggleButton/)    |
| `presentationals/` | Display driven by props                  | [GreetingCard](components/presentationals/GreetingCard/) |
| `container/`       | State, forms and network requests        | [GreetingPanel](components/container/GreetingPanel/)     |
| `pages/`           | Screen composition for a route in `app/` | [Home](components/pages/Home/)                           |

A component may import from its own category and the rows above it. Keep `Name.tsx`, `Name.stories.tsx`, `Name.test.tsx` and the copy in `Name.content.ts` (or `.tsx` for JSX) together in `Name/`. When helpful, extract styles into `Name.styles.ts`, validation into `Name.schema.ts` and helpers into `Name.utils.ts`.

From the repository root, run `pnpm component <category> <Name>` with a folder from the table and a PascalCase name.

```bash
pnpm component designSystem Badge
pnpm component presentationals UserCard --styles --schema --utils
```

The command generates the component, its content, a CSF 4 story and a test that calls `Default.run()`. The independent flags add Tailwind styles, a TypeScript validation example and a utility function. Existing folders are left untouched. For a page, connect the component to a route in `app/` afterwards. Run `pnpm validate` and `pnpm test` after customization.

### Switch languages

Open the [French](http://localhost:3000/fr) or [English](http://localhost:3000/en) home page. At `/`, the [next-intl proxy](proxy.ts) checks the last language selection, then the browser preferences, and falls back to French. An explicit path such as `/en` takes precedence. An unknown locale such as `/de` returns a 404.

Keep translations in each component’s `.content.ts` file. The [catalog](i18n/messages.ts) fills in missing English messages from the French version of each component. For example, the **Français** link on `/en` uses the French label from [Home.content.ts](components/pages/Home/Home.content.ts).

The server reads the route locale in [i18n/request.ts](i18n/request.ts). The layout sets `<html lang>` and sends the browser the messages for `ThemePicker` and [GreetingCounter](components/container/GreetingCounter/). Click **Say hello** twice to try ICU plurals. In Storybook, compare **Pages → Home → Default** and **French**.

### Display a date

Pass a `Date` or a Unix timestamp in milliseconds to the [date helpers](i18n/dates.ts). Use the same route locale (`fr` or `en`) and time zone on the server and in the browser. Both helpers return `null` for an invalid date or time zone.

```ts
import { formatDate, formatDateTime } from '@/i18n/dates'

const instant = new Date('2026-03-29T00:30:00Z')
formatDate(instant, { locale: 'fr', timeZone: 'Europe/Paris' }) // 29 mars 2026
formatDateTime(instant, { locale: 'en', timeZone: 'America/New_York' }) // March 28th, 2026 at 8:30 PM
```

`date-fns` uses the French and US English long formats. Run `pnpm test i18n/dates.test.ts` in Node.js (UTC) and `pnpm test:browser` in Chromium (`Asia/Tokyo`) to verify the same results in both environments.

### Choose the theme

On the home page, press Tab to reach [ThemePicker](components/container/ThemePicker/), then use the arrow keys to select **System**, **Light** or **Dark**. The default **System** option follows changes to the system preference. An explicit choice persists across pages and reloads under the `theme` key in `localStorage`.

The [root layout](app/%5Blocale%5D/layout.tsx) uses `next-themes` to apply the `light` or `dark` class to `<html>` before hydration. Use the Tailwind classes `bg-background` and `text-foreground` to follow this palette.

In Storybook, the **Theme** toolbar menu (paintbrush) changes the interface, docs and examples. The URL keeps your selection as you navigate between stories. Try **Container → ThemePicker → Default** with the keyboard too. Stories with a fixed theme, such as **Input → Dark**, temporarily disable the menu and preserve your preference.

### Import a shadcn/ui component

[components.json](components.json) directs UI primitives to `@/components/designSystem`. Next.js and Storybook share the Tailwind variables in [globals.css](app/globals.css). The `.dark` class applies the dark palette to its container. Explore both palettes under **Design System → Input**.

To add a multiline field, first preview the files and dependencies proposed by the [shadcn/ui CLI](https://ui.shadcn.com/docs/cli#add).

```bash
pnpm exec shadcn add textarea --dry-run
```

The CLI does not detect components already stored in PascalCase folders. Keep existing primitives and adjust imports to use them. For a new component, run the following commands from the repository root.

```bash
pnpm component designSystem Textarea && pnpm exec shadcn add textarea
```

1. In `components/designSystem/`, move `textarea.tsx` to `Textarea/Textarea.tsx`, replacing only the generated placeholder. Keep the [shadcn MIT notice](docs/licenses/shadcn.md) as shown in [Input](components/designSystem/Input/Input.tsx).
2. Update imports to use `@/components/designSystem/Textarea/Textarea`. Arrange each new primitive the CLI adds in its own folder. Avoid `--overwrite`.
3. Adapt the content, CSF 4 stories and story tests in the same folder. Run `pnpm run check`.

### Validate a form with Zod

The [account form schema](components/container/AccountForm/AccountForm.schema.ts) runs in the browser and on the server. Call `accountFormSchema.safeParse(input)` and check `result.success`. On success, `result.data` contains the normalized display name and the trimmed email address. On failure, each entry in `result.error.issues` identifies the field in `path` and provides a translation key in `message`, such as `account.email.invalid`.

The schema infers both `AccountFormInput` and `AccountFormData`. Always validate incoming data on the server, even if the browser has already checked it.

### Explore components with Storybook

Run `pnpm storybook`. Storybook picks an available port and prints the local URL in the terminal. The catalog runs without a Next.js server. Under **Presentationals → GreetingCard**, explore the idle, loading, success and error states. In **Network Error**, select **Try again** to display the sample message. Edit it in the **Controls** panel.

In **Design System → Dialog → Open**, try the [Radix UI dialog](components/designSystem/Dialog/) with your keyboard. Use `Tab` and `Shift + Tab` to cycle through the dialog buttons, then press `Escape` to close it and return focus to **Keyboard shortcuts**.

Import each Lucide icon by path, for example `import X from 'lucide-react/icons/x'`, to avoid loading the full catalog. In this dialog, 16 px icons sit beside the shortcut labels. The close button displays only a 20 px cross and gets its accessible name **Close dialog** from `aria-label`. The SVGs use `aria-hidden="true"` to prevent duplicate announcements. Keep the [Lucide and Feather notices](docs/licenses/lucide.md) when redistributing the icons.

The [Vite configuration](.storybook/main.ts) uses TypeScript aliases and the [preview](.storybook/preview.ts) loads the app’s Tailwind styles. Stories and MSW tests share [sample data](tests/mocks/greeting.ts) without making network requests in Storybook.

Check the generated documentation and the accessibility panel, then run `pnpm build:storybook` to verify the static export. Git ignores the output directory.

To test stories with Storybook 11, install Chromium with `pnpm exec playwright install chromium`, then run `pnpm test:storybook`. Vitest runs each story in Chromium without starting the catalog. A detected accessibility violation fails the test. Inspect the affected elements in the **Accessibility** panel.

### Unit and component tests

The `pnpm test`, `pnpm test:watch` and `pnpm test:coverage` commands only run the `server` and `client` suites and work without Chromium. Both suites use UTC and the `@/` alias. They run without a Next.js server. Tests can use `describe`, `it`, `expect` and `vi` without importing them.

| Suite    | Environment                     | Default files              | Command                      |
| -------- | ------------------------------- | -------------------------- | ---------------------------- |
| `server` | Node.js                         | `*.test.ts`, `*.test.js`   | `pnpm test --project server` |
| `client` | jsdom and React Testing Library | `*.test.tsx`, `*.test.jsx` | `pnpm test --project client` |

A `.client` or `.server` suffix before `.test` or `.spec` takes precedence over the file extension. For example, `storage.client.test.ts` can access `window` and `Header.server.test.tsx` can test rendering without a DOM. To target one case, run `pnpm test tests/tool-versions.test.ts -t "missing tools"`.

Before each test, Vitest clears mock call histories and restores methods replaced with `vi.spyOn`. In the client suite, the [setup file](tests/setup-dom.ts) adds jest-dom assertions.

The [GreetingCard stories](components/presentationals/GreetingCard/GreetingCard.stories.tsx) use CSF 4. Import `preview` from `@/.storybook/preview`, declare the component with `preview.meta(...)` and export each scenario with `meta.story(...)`.

In the [colocated test](components/presentationals/GreetingCard/GreetingCard.test.tsx), import named stories from `./GreetingCard.stories`. For example, `await Loading.run()` initializes the Next.js router and renders the story. Use React Testing Library’s `screen` to check the result.

Find elements by role and accessible name, as shown in the [home page rendering](components/pages/Home/Home.test.tsx) and [keyboard navigation](components/designSystem/ToggleButton/ToggleButton.test.tsx) examples.

Use end-to-end tests in a real browser for Next.js navigation, asynchronous Server Components and layout checks.

### Mocking an API with MSW

Both Vitest suites (`server` and `client`) intercept HTTP requests with MSW. Run `pnpm test tests/api.test.ts GreetingPanel` to try the [Node.js](tests/api.test.ts) and [React](components/container/GreetingPanel/GreetingPanel.test.tsx) scenarios without an external API.

1. Add synthetic data and a typed HTTP handler to [tests/mocks/handlers.ts](tests/mocks/handlers.ts). Add the default handler to `handlers`. Component examples can reuse this module.
2. In a test, import `server` from `@/tests/mocks/server` and the scenario from `@/tests/mocks/handlers`. Before the request, call `server.use(greetingNetworkError)` to simulate a network failure or `server.use(greetingSuccess(500))` to delay the response by 500 ms.
3. Check the visible result. The [setup file](tests/setup-api.ts) restores the handlers after each test. An unhandled request fails the test even if the component catches the error.

Keep mocks in tests and examples. Vitest uses MSW in Node.js, including when running with jsdom. No service worker is needed in `public/`.

### Test coverage

Run `pnpm test:coverage` for a summary and open `coverage/index.html` to find uncovered lines. The same directory contains LCOV (`lcov.info`) and Cobertura (`cobertura-coverage.xml`) reports. Git ignores these files. The regular `pnpm test` command skips coverage collection.

The [Vitest configuration](vitest.config.ts) includes JavaScript and TypeScript application modules even when no test imports them. It excludes tests, tooling scripts, configuration files and generated code. Playwright exercises the layout and localized routes outside this measurement.

For code review, we suggest keeping lines and statements at or above 40% and functions at or above 50%. These thresholds are advisory. Revisit them as the application grows.

### End-to-end tests

Install Chromium after the first `pnpm install` and after each Playwright update.

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

[Playwright](playwright.config.ts) reuses the local server at `http://127.0.0.1:3000` or runs `pnpm dev` if the port is free. The [home page scenario](e2e/home.spec.ts) checks direct visits, language switching, plurals and fallbacks. Update it when you customize the page.

Open the report with `pnpm exec playwright show-report`. If a test fails, open the trace from the report or run `pnpm exec playwright show-trace path/to/trace.zip`. Traces exclude screenshots, DOM snapshots, source files and attachments. Actions and error messages may contain input values. Use synthetic data only.

### Page accessibility

After installing Chromium, run `pnpm test:a11y` to select Playwright tests tagged `@a11y`. The [home page test](e2e/home.spec.ts) checks both `/fr` and `/en` with the default axe-core rules. These tests also run as part of `pnpm test:e2e` and fail CI on violations.

The terminal shows the rule, the affected selector and a suggested fix. Run `pnpm exec playwright show-report`, open the test and inspect the `axe-results.json` attachment. Entries under `violations` fail the test. Entries under `incomplete` need human review.

To cover another state, tag a test with `@a11y`, wait for the expected content to be visible and call [`await expectAccessible(page)`](e2e/accessibility.ts). No exceptions are configured. If an exception becomes necessary, limit it to the affected rule and element and document the reason and tracking issue in the test.

Complement the automated scan with these manual checks on the production build.

- **Keyboard and focus** — Navigate controls with Tab and Shift + Tab. Check for visible focus, logical order and keyboard traps. Try Enter, Space and Escape where applicable. On the home page, switch themes, change languages and activate the counter.
- **Screen reader** — With VoiceOver or NVDA, navigate to the main landmark on `/en` and check that “Hello world!” is announced as a level-one heading. For interactive flows, also check names, states and error messages.

### Visual regression tests with Chromatic

CI builds Storybook even without a Chromatic account. Once enabled, [Chromatic](https://www.chromatic.com/docs/github-actions/) compares rendered stories, including `Pages/Home`, with their baselines. Playwright still covers user flows and page accessibility.

1. Link your GitHub repository to a Chromatic project. Under **Settings → Secrets and variables → Actions**, add the repository secret `CHROMATIC_PROJECT_TOKEN`. Keep its value out of Git.
2. Run CI on `main` to establish the initial baselines. CI publishes Storybook on pushes to `main` and on same-repository PRs. Fork and Dependabot PRs never publish.
3. If a change is detected, follow the Chromatic link from the PR checks or the `storybook` job logs. Fix the regression and push the fix, or accept intentional changes in Chromatic and rerun the failed jobs. CI never accepts changes on your behalf.

To publish from your machine, set `CHROMATIC_PROJECT_TOKEN` in your environment and run `pnpm test:visual`. To test stories locally without publishing, run `pnpm test:storybook`.

## Contributing

Have a fix, an idea or a documentation improvement? Start with the [GitHub issues](https://github.com/Daikozi/starter/issues).
The [contributing guide](CONTRIBUTING.en.md) explains how to work from a fork, check your changes and open a pull request.

## CI and dependency updates

The [GitHub Actions workflow](.github/workflows/ci.yml) runs on pull requests and pushes to `main`.

1. Seven jobs start in parallel. `gitleaks` scans incoming commits, `format` checks formatting, `lint` runs ESLint, `typecheck` checks types and `knip` finds unused code. `vitest` runs tests with coverage and `storybook` builds the stories for [visual review](#visual-regression-tests-with-chromatic).
2. Once these checks pass, `production` builds Next.js and runs Playwright against that build on a dedicated server on port 3100.
3. The required `validate-and-build` check evaluates all results, even if the build was skipped. A skipped required step fails its job. A failed, skipped or cancelled job blocks merging.

In **Actions**, download `vitest-coverage` for the LCOV and Cobertura reports for seven days. If Playwright fails, available traces are kept in `playwright-traces` for three days. The HTML coverage report and the `.next` directory stay on the machine that generated them.

### Check a branch before a PR

In a Git clone, use the [project’s tool versions](#getting-started) to install the dependencies, Gitleaks and Chromium once.

```bash
pnpm install --frozen-lockfile
pnpm secrets:install
pnpm exec playwright install chromium
```

Make sure port 3100 is free and run `pnpm run check` from the repository root. The command runs these steps in order and stops at the first failure with a nonzero exit code. It returns `0` when all checks pass.

1. Gitleaks scans staged changes, then `pnpm validate` runs Prettier, ESLint, TypeScript and Knip.
2. Vitest measures coverage, then tests dates and stories in Chromium. Storybook builds the local catalog.
3. Next.js builds the application. Playwright starts that build on `127.0.0.1:3100` and runs the end-to-end and accessibility tests without reusing the development server.

[CI](.github/workflows/ci.yml) runs checks in parallel, validates the PR title and scans incoming commits. The local command also tests the stories in addition to building Storybook. Reports stay on your machine and the command never publishes to Chromatic.

To scan the commits on your branch since `origin/main` as well, run this command in a clone with full history.

```bash
node scripts/gitleaks.js range "$(git rev-parse origin/main)" "$(git rev-parse HEAD)"
```

To verify CI changes, use a test PR. Make one check fail, then simulate a skipped required step by adding `if: false` to its command. In both cases, confirm that `production` is skipped and `validate-and-build` blocks merging. Restore the workflow and check all nine jobs on the PR, then check the merge commit’s `push` run in **Actions**.

### Starter releases

Use `fix:` for a patch, `feat:` for a backward-compatible feature and `feat!:` for a breaking change. Keep the issue identifier after the prefix, for example `feat: [ST-42] Add search`. [Release Please](docs/release-please.en.md) prepares the version and changelog in a dedicated PR. Merging it publishes the release on GitHub.

### Renovate policy

Once enabled, [Renovate](renovate.json) groups related dependencies and opens regular pull requests between midnight and 6 a.m. Paris time. Up to five regular pull requests can be open at once.

| Update                                              | Merge policy              |
| --------------------------------------------------- | ------------------------- |
| Patch or minor release                              | Automatic after CI passes |
| Weekly lockfile maintenance on Mondays              | Automatic after CI passes |
| Major release or any change to Node.js, npm or pnpm | Manual after review       |

Regular updates must be at least **14 days** old. [pnpm](pnpm-workspace.yaml) applies this rule to transitive dependencies too, with specific exceptions for versions already in the lockfile when the rule took effect. Security fixes can skip the queue and the 14-day wait. The same merge policies apply.

<details>
<summary><strong>Enable required checks and Renovate on a new GitHub repository</strong></summary>

1. Publish the `main` branch and confirm that the first CI run passes.
2. Under **Settings → Rules → Rulesets**, import the [branch ruleset](.github/main.ruleset.json). Confirm that GitHub requires `validate-and-build` to pass on an up-to-date branch before merging.
3. Enable Issues and Dependabot alerts, then grant the [Renovate GitHub App](https://github.com/apps/renovate) access to the repository.
4. Open the **Dependency Dashboard** in Issues to track pending updates.

Renovate handles merges directly. GitHub’s native auto-merge setting can stay off.

</details>

## License

This starter is available under the [MIT License](LICENSE). If you redistribute a copy or a substantial portion of the starter, keep the copyright notices and license text.

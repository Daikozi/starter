# Next.js Starter

[Français](README.md) · **English**

**[Daikozi/starter](https://github.com/Daikozi/starter) is a public project** for starting a Next.js app with a reproducible development environment, shared coding conventions and automated dependency updates.

The home page is deliberately minimal. The starter includes the App Router, TypeScript in strict mode, Tailwind CSS and Turbopack. It also comes with [instructions for coding agents](AGENTS.md) and quality checks you can run from your first change.

[Getting started](#getting-started) · [Customization](#customization) · [Commands](#commands) · [Contributing](#contributing) · [CI and dependency updates](#ci-and-dependency-updates)

## Getting started

```bash
git clone https://github.com/Daikozi/starter.git
cd starter
```

Use the exact versions of **Node.js**, **npm** and **pnpm** listed under `engines` in [package.json](package.json). The [environment check](scripts/check-env.js) reports any version mismatch before you install dependencies or start the app.

- **With Volta**, the project automatically selects the required Node.js and npm versions when you enter the project directory.
- **With nvm**, run `nvm install` and then `nvm use` to load the Node.js version specified in [.nvmrc](.nvmrc).
- **For dependencies and scripts**, use pnpm. The `packageManager` field pins its version.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) and replace “Hello world!” in [app/page.tsx](app/page.tsx). The page updates automatically.

## Customization

| To change…                           | Start with…                                                                            |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| Project name                         | The `name` field in [package.json](package.json)                                       |
| Site title, description and language | [app/layout.tsx](app/layout.tsx)                                                       |
| Home page                            | [app/page.tsx](app/page.tsx)                                                           |
| Global styles and Tailwind CSS       | [app/globals.css](app/globals.css)                                                     |
| Path aliases and import conventions  | [tsconfig.json](tsconfig.json), [ESLint](eslint.config.js) and [Prettier](.prettierrc) |

The `@/` alias points to the project root. For files in the same directory, use a relative import such as `./Button`.
ESLint blocks direct imports from `next/link`. Before adding internal links, create your own `Link` component and update the rule to point to it, or allow `next/link` in the [ESLint configuration](eslint.config.js).

> [!NOTE]
> The GitHub repository is public. The `"private": true` field in `package.json` prevents accidental publication to npm.

## Commands

| Command             | What it does                                                                |
| ------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`          | Start the development server                                                |
| `pnpm format`       | Format files and sort imports                                               |
| `pnpm format:check` | Check formatting without changing files                                     |
| `pnpm lint`         | Run ESLint. Add `--fix` to apply available fixes                            |
| `pnpm typecheck`    | Generate Next.js route types and run the TypeScript compiler to check types |
| `pnpm validate`     | Check formatting, lint rules and types in one command                       |
| `pnpm build`        | Build the app for production                                                |
| `pnpm start`        | Serve the latest production build locally                                   |

## Contributing

Start each change with a [GitHub issue](https://github.com/Daikozi/starter/issues) describing the goal and acceptance criteria.
Once GitHub assigns a number, use it in the issue title, branch name and pull request.

| For issue #42                              | Example              |
| ------------------------------------------ | -------------------- |
| Issue, first commit and pull request title | `[ST-42] Add search` |
| Branch created from `main`                 | `st-42`              |
| Reference in the PR description            | `Refs #42`           |

Open the PR against `main` and move the issue to **En revue** (in review). The protected branch requires CI to pass.
Keep the issue open through testing and validation until the change is live in production.

## CI and dependency updates

The [GitHub Actions workflow](.github/workflows/ci.yml) runs a single job, `validate-and-build`, on pull requests and every push to `main`. To run the same checks locally, use these commands in order.

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm build
```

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

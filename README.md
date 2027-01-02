# Starter Next.js

**Français** · [English](README.en.md)

**[Daikozi/starter](https://github.com/Daikozi/starter) est un projet public** pour démarrer une application Next.js avec un environnement reproductible, des conventions de code partagées et des mises à jour de dépendances automatisées.

La page d’accueil est volontairement minimale. Le projet fournit déjà l’App Router, TypeScript en mode strict, Tailwind CSS et Turbopack. Les [consignes pour les agents](AGENTS.md) et les contrôles de qualité accompagnent le code dès le premier changement.

[Démarrage](#démarrage) · [Personnalisation](#personnalisation) · [Commandes](#commandes) · [Contribuer](#contribuer) · [CI et mises à jour](#ci-et-mises-à-jour) · [Licence](#licence)

## Démarrage

Pour démarrer un projet indépendant, ouvrez [Use this template](https://github.com/Daikozi/starter/generate), choisissez le propriétaire, le nom et la visibilité, puis créez le dépôt à partir de la branche par défaut uniquement. Pour contribuer au starter, suivez plutôt le [guide de contribution](CONTRIBUTING.md).

Clonez **votre nouveau dépôt** en remplaçant `COMPTE` et `PROJET`.

```bash
git clone https://github.com/COMPTE/PROJET.git
cd PROJET
```

Avant la première intégration sur `main` dans votre projet, préparez ces changements sur une branche dédiée.

1. Adaptez le nom dans [package.json](package.json), les deux README, les guides de contribution et [AGENTS.md](AGENTS.md). Remplacez les liens vers `Daikozi/starter` et son Kanban par les vôtres.
2. Choisissez une version initiale identique dans `package.json` et [le manifeste](.release-please-manifest.json) (par exemple `0.1.0`). Remplacez le contenu de `CHANGELOG.md` par un titre. Si [la configuration](release-please-config.json) contient `bootstrap-sha`, retirez-le ou utilisez le SHA initial de votre dépôt.
3. Configurez [Release Please](docs/release-please.md), les protections de branche et les intégrations souhaitées sur votre dépôt. Vérifiez la CI avant d’exiger le contrôle `validate-and-build`.

Utilisez les versions exactes de **Node.js**, **npm** et **pnpm** indiquées dans le champ `engines` de [package.json](package.json). Le [contrôle de l’environnement](scripts/check-env.js) signale tout écart avant l’installation ou le démarrage.

- **Avec Volta**, Node.js et npm sont sélectionnés automatiquement dans le dossier du projet.
- **Avec nvm**, exécutez `nvm install` puis `nvm use` pour charger la version de Node.js indiquée dans [.nvmrc](.nvmrc).
- **Pour les dépendances et les scripts**, utilisez pnpm. Sa version est fixée dans le champ `packageManager`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Ouvrez [localhost:3000/fr](http://localhost:3000/fr), puis remplacez « Bonjour le monde ! » dans [Home.content.ts](components/pages/Home/Home.content.ts). La page se met à jour automatiquement.

Avant le premier commit, lancez `pnpm secrets:install` pour installer Gitleaks dans le projet. Le [guide des hooks Git](CONTRIBUTING.md#hooks-git) décrit les contrôles avant commit et push.

## Personnalisation

| Pour modifier…                                | Commencez par…                                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Le nom du projet                              | Le champ `name` de [package.json](package.json)                                                   |
| Le titre, la description et la langue du site | [`app/[locale]/layout.tsx`](app/%5Blocale%5D/layout.tsx)                                          |
| La page d’accueil                             | [Home.tsx](components/pages/Home/Home.tsx) · [`app/[locale]/page.tsx`](app/%5Blocale%5D/page.tsx) |
| Les styles globaux et Tailwind CSS            | [app/globals.css](app/globals.css)                                                                |
| Les alias et les conventions d’import         | [tsconfig.json](tsconfig.json), [ESLint](eslint.config.js) et [Prettier](.prettierrc)             |

L’alias `@/` pointe vers la racine du projet. Dans un même dossier, utilisez un import relatif comme `./Button`.
Pour les liens internes, importez `Link` depuis [@/i18n/navigation](i18n/navigation.ts) pour conserver la langue de la route. ESLint interdit l’import direct de `next/link`.

> [!NOTE]
> Le dépôt GitHub est public. Le champ `"private": true` de `package.json` empêche la publication accidentelle du projet sur npm.

### Variables d’environnement

Le starter démarre et se compile sans fichier `.env` ni service externe. Pour personnaliser la configuration, créez `.env.local` à partir de [`.env.example`](.env.example) depuis la racine du projet.

```bash
test -e .env.local || cp .env.example .env.local
```

Si `.env.local` existe déjà, la commande le conserve. Ajoutez uniquement les clés manquantes, adaptez les valeurs locales et relancez Next.js. Git ignore les fichiers `.env*` sauf le modèle à la racine. Ne mettez jamais de vrais identifiants dans le modèle.

[T3 Env](https://env.t3.gg/docs/nextjs) et Zod vérifient les variables au chargement de [next.config.ts](next.config.ts). Une chaîne vide équivaut à une variable absente.

- **Navigateur** — Importez `clientEnv` depuis [`@/env/client`](env/client.ts). `NEXT_PUBLIC_APP_URL` accepte une adresse HTTP ou HTTPS sans identifiants. Cette adresse est facultative. Les valeurs `NEXT_PUBLIC_*` sont publiques et fixées lors du build. N’y placez aucun secret.
- **Serveur** — Importez `serverEnv` depuis [`@/env/server`](env/server.ts). Par défaut, `DATABASE_ENABLED` vaut `false` et `DATABASE_URL` est ignorée. Avec `DATABASE_ENABLED=true`, fournissez une URL `postgres://` ou `postgresql://` avec un hôte. La validation vérifie le format sans ouvrir de connexion.

En cas d’erreur, corrigez la variable indiquée. Le message de validation n’affiche jamais sa valeur.

## Commandes

| Commande               | Utilité                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------- |
| `pnpm run doctor`      | Diagnostiquer les versions, les variables et les services activés                        |
| `pnpm dev`             | Lancer le serveur de développement                                                       |
| `pnpm storybook`       | Explorer les composants dans Storybook                                                   |
| `pnpm test:storybook`  | Tester les stories et leur accessibilité dans Chromium                                   |
| `pnpm build:storybook` | Générer le catalogue statique dans `storybook-static/`                                   |
| `pnpm format`          | Formater les fichiers et trier les imports et les classes Tailwind CSS                   |
| `pnpm format:check`    | Vérifier le formatage sans modifier les fichiers                                         |
| `pnpm lint`            | Analyser le code avec ESLint. Ajouter `--fix` pour appliquer les corrections disponibles |
| `pnpm knip`            | Repérer les fichiers, exports et dépendances inutilisés                                  |
| `pnpm typecheck`       | Générer les types des routes Next.js et vérifier TypeScript                              |
| `pnpm validate`        | Vérifier le formatage, les règles ESLint, les types et le code inutilisé                 |
| `pnpm run check`       | Exécuter les contrôles locaux avant une PR                                               |
| `pnpm test`            | Exécuter les tests unitaires et les tests de composants avec Vitest                      |
| `pnpm test:coverage`   | Mesurer la couverture du code applicatif avec Vitest et V8                               |
| `pnpm test:watch`      | Relancer les tests concernés à chaque modification                                       |
| `pnpm test:browser`    | Vérifier les formats de date dans Chromium                                               |
| `pnpm test:a11y`       | Analyser l’accessibilité des pages avec axe-core et Playwright                           |
| `pnpm test:visual`     | Publier Storybook sur Chromatic pour comparer les rendus (jeton requis)                  |
| `pnpm test:e2e`        | Tester l’application dans Chromium avec Playwright                                       |
| `pnpm test:e2e:debug`  | Parcourir un scénario pas à pas dans l’inspecteur Playwright                             |
| `pnpm build`           | Compiler l’application pour la production                                                |
| `pnpm start`           | Servir localement la dernière compilation de production                                  |

### Diagnostiquer l’environnement

Après `pnpm install --frozen-lockfile`, lancez `pnpm run doctor` depuis la racine du projet. La commande vérifie les versions de Node.js, npm et pnpm, puis charge les fichiers `.env*` avec [le chargeur de Next.js](https://nextjs.org/docs/app/guides/environment-variables) et applique les schémas T3 Env. Elle utilise le mode développement par défaut et respecte `NODE_ENV` pour la production et les tests.

Avec `DATABASE_ENABLED=true`, installez les outils clients PostgreSQL et rendez [`pg_isready`](https://www.postgresql.org/docs/current/app-pg-isready.html) accessible dans le `PATH`. Le diagnostic vérifie que le serveur accepte les connexions sur l’hôte et le port de `DATABASE_URL` (5432 par défaut). Il ne transmet pas les identifiants de cette URL et ne vérifie ni le mot de passe ni les migrations. Si PostgreSQL est désactivé, cette étape est ignorée.

La commande ne modifie aucun fichier du projet et n’affiche pas les valeurs des variables de l’application. Elle renvoie `0` si les contrôles réussissent ou `1` avec une piste de résolution en cas d’échec. Après correction, relancez-la.

### Repérer le code inutilisé

Lancez `pnpm knip` pour repérer les fichiers, exports et dépendances inutilisés sans modifier le projet. Knip s’exécute aussi dans `pnpm validate` et avant chaque push, après Gitleaks. Une alerte bloque le push local. En CI, le job `knip` vérifie le code de la PR et bloque le build de production et la fusion en cas d’échec.

Knip détecte les routes Next.js, les stories, les tests et les scripts à partir des conventions du projet et des configurations existantes. Si un fichier est chargé indirectement, vérifiez les points d’entrée avec `pnpm knip --debug` avant de proposer sa suppression dans une PR séparée.

### Organiser les composants

Chaque composant a son propre dossier dans `components/`. Choisissez sa catégorie en fonction de son rôle.

| Dossier            | Rôle                                                    | Exemple                                                  |
| ------------------ | ------------------------------------------------------- | -------------------------------------------------------- |
| `designSystem/`    | Éléments d’interface réutilisables                      | [ToggleButton](components/designSystem/ToggleButton/)    |
| `presentationals/` | Affichage piloté par les props                          | [GreetingCard](components/presentationals/GreetingCard/) |
| `container/`       | Gestion de l’état, des formulaires et des appels réseau | [GreetingPanel](components/container/GreetingPanel/)     |
| `pages/`           | Assemblage d’un écran utilisé par une route de `app/`   | [Home](components/pages/Home/)                           |

Un composant peut importer ceux de sa catégorie et des lignes précédentes. Dans le dossier `Name/`, regroupez `Name.tsx`, `Name.stories.tsx`, `Name.test.tsx` et les textes dans `Name.content.ts` (ou `.tsx` pour du JSX). Si nécessaire, extrayez les styles dans `Name.styles.ts`, la validation dans `Name.schema.ts` et les fonctions utilitaires dans `Name.utils.ts`.

Depuis la racine du dépôt, lancez `pnpm component <catégorie> <Nom>` avec un dossier du tableau et un nom en PascalCase.

```bash
pnpm component designSystem Badge
pnpm component presentationals UserCard --styles --schema --utils
```

La commande génère le composant, son contenu, une story CSF 4 et un test qui exécute `Default.run()`. Les options indépendantes ajoutent les styles Tailwind, un exemple de validation TypeScript et une fonction utilitaire. Un dossier existant reste intact. Pour une page, reliez ensuite le composant à une route dans `app/`. Lancez `pnpm validate` et `pnpm test` après personnalisation.

### Changer de langue

Ouvrez [la page en français](http://localhost:3000/fr) ou [la page en anglais](http://localhost:3000/en). À la racine `/`, [le proxy](proxy.ts) de `next-intl` utilise le dernier choix de langue, puis les préférences du navigateur et enfin le français. Une adresse explicite comme `/en` a priorité. Une langue inconnue comme `/de` renvoie une erreur 404.

Placez les textes dans le fichier `.content.ts` du composant. [Le catalogue](i18n/messages.ts) complète les messages anglais manquants avec les textes français de chaque composant. Par exemple, le lien **Français** sur `/en` reprend le libellé de [Home.content.ts](components/pages/Home/Home.content.ts).

Le serveur lit la langue de la route dans [i18n/request.ts](i18n/request.ts). Le layout renseigne `<html lang>` et transmet au navigateur les messages de `ThemePicker` et de [GreetingCounter](components/container/GreetingCounter/). Cliquez deux fois sur **Dire bonjour** pour tester les pluriels ICU. Dans Storybook, comparez **Pages → Home → Default** et **French**.

### Afficher une date

Passez aux [fonctions de date](i18n/dates.ts) un objet `Date` ou un nombre de millisecondes depuis l’époque Unix. Utilisez la même langue de route (`fr` ou `en`) et le même fuseau horaire sur le serveur et dans le navigateur. Les deux fonctions renvoient `null` si la date ou le fuseau est invalide.

```ts
import { formatDate, formatDateTime } from '@/i18n/dates'

const instant = new Date('2026-03-29T00:30:00Z')
formatDate(instant, { locale: 'fr', timeZone: 'Europe/Paris' }) // 29 mars 2026
formatDateTime(instant, { locale: 'en', timeZone: 'America/New_York' }) // March 28th, 2026 at 8:30 PM
```

`date-fns` utilise les formats longs français et anglais américain. Lancez `pnpm test i18n/dates.test.ts` sous Node.js (UTC) et `pnpm test:browser` dans Chromium (`Asia/Tokyo`) pour vérifier les mêmes résultats dans les deux environnements.

### Choisir le thème

Sur l’accueil, utilisez la touche Tab pour atteindre [ThemePicker](components/container/ThemePicker/), puis les flèches pour choisir **Système**, **Clair** ou **Sombre**. Par défaut, **Système** suit les changements du système. Un choix explicite reste actif entre les pages et après rechargement grâce à la clé `theme` de `localStorage`.

Le [layout racine](app/%5Blocale%5D/layout.tsx) utilise `next-themes` pour appliquer la classe `light` ou `dark` sur `<html>` avant l’hydratation. Utilisez les classes Tailwind `bg-background` et `text-foreground` pour suivre cette palette.

Dans Storybook, le menu **Theme** (pinceau) de la barre d’outils change l’interface, la documentation et les exemples. Le choix reste dans l’URL quand vous passez d’une story à l’autre. Essayez aussi **Container → ThemePicker → Default** au clavier. Les scénarios qui imposent un thème, comme **Input → Dark**, désactivent temporairement le menu et conservent votre préférence.

### Importer un composant shadcn/ui

[components.json](components.json) dirige les primitives vers `@/components/designSystem`. Next.js et Storybook partagent les variables Tailwind de [globals.css](app/globals.css). La classe `.dark` active la palette sombre sur son conteneur. Retrouvez les deux rendus dans **Design System → Input**.

Pour ajouter un champ multiligne, vérifiez d’abord les fichiers et les dépendances proposés par la [CLI shadcn/ui](https://ui.shadcn.com/docs/cli#add).

```bash
pnpm exec shadcn add textarea --dry-run
```

La CLI ne détecte pas les composants déjà rangés dans un dossier PascalCase. Si une primitive existe, conservez-la et adaptez les imports. Pour un nouveau composant, lancez depuis la racine du dépôt les commandes suivantes.

```bash
pnpm component designSystem Textarea && pnpm exec shadcn add textarea
```

1. Dans `components/designSystem/`, déplacez `textarea.tsx` vers `Textarea/Textarea.tsx` en remplaçant uniquement l’exemple du générateur. Conservez la [mention MIT de shadcn](docs/licenses/shadcn.md) comme dans [Input](components/designSystem/Input/Input.tsx).
2. Corrigez les imports vers `@/components/designSystem/Textarea/Textarea`. Répétez cette étape de rangement pour chaque nouvelle primitive ajoutée par la CLI. Évitez `--overwrite`.
3. Adaptez les textes, les stories CSF 4 et leurs tests dans le même dossier. Lancez `pnpm run check`.

### Valider un formulaire avec Zod

Le [schéma du formulaire de compte](components/container/AccountForm/AccountForm.schema.ts) s’utilise dans le navigateur et sur le serveur. Appelez `accountFormSchema.safeParse(input)` et vérifiez `result.success`. En cas de succès, `result.data` contient le nom normalisé et l’adresse e-mail sans espaces aux extrémités. En cas d’échec, chaque entrée de `result.error.issues` indique le champ dans `path` et une clé de traduction dans `message`, par exemple `account.email.invalid`.

Les types `AccountFormInput` et `AccountFormData` sont déduits du schéma. Validez toujours les données reçues sur le serveur, même si le navigateur les a déjà vérifiées.

### Explorer les composants avec Storybook

Lancez `pnpm storybook`. Storybook choisit un port disponible et affiche l’adresse locale dans le terminal. Le catalogue fonctionne sans serveur Next.js. Dans **Presentationals → GreetingCard**, explorez les états initial, en chargement, en succès et en erreur. Dans **Network Error**, cliquez sur **Try again** pour afficher le message fictif. Le panneau **Controls** permet de le modifier.

Dans **Design System → Dialog → Open**, testez le [dialogue Radix UI](components/designSystem/Dialog/) au clavier. Utilisez `Tab` et `Maj + Tab` pour parcourir les boutons du dialogue, puis `Échap` pour le fermer et rendre le focus au bouton **Keyboard shortcuts**.

Importez chaque icône Lucide par son chemin, par exemple `import X from 'lucide-react/icons/x'`, pour éviter de charger le catalogue. Dans ce dialogue, les icônes de 16 px accompagnent les libellés des raccourcis. Le bouton de fermeture affiche uniquement la croix de 20 px et porte le nom **Close dialog** grâce à `aria-label`. Les SVG utilisent `aria-hidden="true"` pour éviter une annonce en double. Conservez les [mentions de Lucide et Feather](docs/licenses/lucide.md) lors de la redistribution.

La [configuration Vite](.storybook/main.ts) reprend les alias TypeScript et [l’aperçu](.storybook/preview.ts) charge les styles Tailwind de l’application. Les exemples et les tests MSW partagent les [données fictives](tests/mocks/greeting.ts) sans appel réseau dans Storybook.

Vérifiez la documentation générée et le panneau d’accessibilité, puis lancez `pnpm build:storybook` pour contrôler l’export statique. Git ignore le dossier de sortie.

Pour tester les stories avec Storybook 11, installez Chromium avec `pnpm exec playwright install chromium`, puis lancez `pnpm test:storybook`. Vitest exécute chaque story dans Chromium sans démarrer le catalogue. Une violation d’accessibilité détectée fait échouer le test. Le panneau **Accessibility** permet d’inspecter les éléments concernés.

### Tests unitaires et tests de composants

Les commandes `pnpm test`, `pnpm test:watch` et `pnpm test:coverage` ciblent uniquement les suites `server` et `client`. Elles fonctionnent sans Chromium. Ces deux suites utilisent le fuseau horaire UTC et l’alias `@/`. Elles fonctionnent sans serveur Next.js. Les fonctions `describe`, `it`, `expect` et `vi` sont disponibles sans import dans les tests.

| Suite    | Environnement                  | Fichiers par défaut        | Commande                     |
| -------- | ------------------------------ | -------------------------- | ---------------------------- |
| `server` | Node.js                        | `*.test.ts`, `*.test.js`   | `pnpm test --project server` |
| `client` | jsdom et React Testing Library | `*.test.tsx`, `*.test.jsx` | `pnpm test --project client` |

Le suffixe `.client` ou `.server` avant `.test` ou `.spec` a priorité sur l’extension. Par exemple, `storage.client.test.ts` peut accéder à `window` et `Header.server.test.tsx` peut tester un rendu sans DOM. Pour cibler un cas, lancez `pnpm test tests/tool-versions.test.ts -t "missing tools"`.

Avant chaque test, Vitest efface l’historique des appels des mocks et restaure les méthodes remplacées avec `vi.spyOn`. Dans la suite client, le [fichier de préparation](tests/setup-dom.ts) ajoute les assertions de jest-dom.

Les [stories de GreetingCard](components/presentationals/GreetingCard/GreetingCard.stories.tsx) utilisent CSF 4. Importez `preview` depuis `@/.storybook/preview`, déclarez le composant avec `preview.meta(...)`, puis exportez chaque scénario avec `meta.story(...)`.

Dans le [test associé](components/presentationals/GreetingCard/GreetingCard.test.tsx), importez les scénarios par leur nom depuis `./GreetingCard.stories`. Par exemple, `await Loading.run()` initialise le routeur Next.js et affiche la story. Utilisez ensuite `screen` de React Testing Library pour vérifier le résultat.

Recherchez les éléments par rôle et nom accessible, comme dans les exemples de [rendu de la page d’accueil](components/pages/Home/Home.test.tsx) et de [navigation au clavier](components/designSystem/ToggleButton/ToggleButton.test.tsx).

Réservez les parcours de navigation Next.js, les composants serveur asynchrones et les vérifications de mise en page à des tests de bout en bout dans un navigateur réel.

### Simuler une API avec MSW

Les suites Vitest `server` et `client` interceptent les appels HTTP avec MSW. Lancez `pnpm test tests/api.test.ts GreetingPanel` pour voir les scénarios [Node.js](tests/api.test.ts) et [React](components/container/GreetingPanel/GreetingPanel.test.tsx) fonctionner sans API externe.

1. Ajoutez les données fictives et le gestionnaire HTTP typé dans [tests/mocks/handlers.ts](tests/mocks/handlers.ts). Ajoutez la réponse par défaut à `handlers`. Ce module est réutilisable dans les exemples de composants.
2. Dans un test, importez `server` depuis `@/tests/mocks/server` et le scénario depuis `@/tests/mocks/handlers`. Avant la requête, appelez `server.use(greetingNetworkError)` pour simuler une panne ou `server.use(greetingSuccess(500))` pour retarder la réponse de 500 ms.
3. Vérifiez le résultat visible. Le [fichier de préparation](tests/setup-api.ts) rétablit les gestionnaires après chaque test. Une requête sans gestionnaire fait échouer le test, même si le composant intercepte l’erreur.

Gardez les simulations dans les tests et les exemples. Vitest utilise MSW sous Node.js, y compris avec jsdom. Aucun service worker n’est nécessaire dans `public/`.

### Couverture des tests

Lancez `pnpm test:coverage` pour afficher le résumé et ouvrez `coverage/index.html` pour repérer les lignes non exécutées. Le même dossier contient les rapports LCOV (`lcov.info`) et Cobertura (`cobertura-coverage.xml`). Git ignore ces fichiers. La commande `pnpm test` reste sans collecte de couverture.

La [configuration Vitest](vitest.config.ts) inclut les modules JavaScript et TypeScript de l’application, même ceux qu’aucun test n’importe. Elle exclut notamment les tests, les scripts d’outillage, les configurations et le code généré. Playwright vérifie le layout et les routes localisées en dehors de cette mesure.

Pour la revue, nous proposons de maintenir au moins 40 % des lignes et des instructions et 50 % des fonctions. Ces seuils sont indicatifs. Réévaluez-les à mesure que l’application évolue.

### Tests de bout en bout

Installez Chromium après le premier `pnpm install` et après chaque mise à jour de Playwright.

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

[Playwright](playwright.config.ts) réutilise le serveur local sur `http://127.0.0.1:3000` ou démarre `pnpm dev` si le port est libre. Le [scénario d’accueil](e2e/home.spec.ts) vérifie les accès directs, le changement de langue, les pluriels et les valeurs de repli. Adaptez-le lorsque vous personnalisez la page.

Ouvrez le rapport avec `pnpm exec playwright show-report`. En cas d’échec, ouvrez la trace depuis le rapport ou lancez `pnpm exec playwright show-trace chemin/vers/trace.zip`. Les traces excluent les captures d’écran, les instantanés du DOM, les sources et les pièces jointes. Les actions et les messages d’erreur peuvent contenir des valeurs saisies. Utilisez uniquement des données fictives.

### Accessibilité des pages

Après l’installation de Chromium, lancez `pnpm test:a11y` pour exécuter les scénarios Playwright marqués `@a11y`. Le [test d’accueil](e2e/home.spec.ts) analyse les pages `/fr` et `/en` avec les règles par défaut d’axe-core. Ces scénarios font aussi partie de `pnpm test:e2e` et bloquent la CI en cas de violation.

Le terminal indique la règle, le sélecteur concerné et une piste de correction. Dans `pnpm exec playwright show-report`, ouvrez le test puis la pièce jointe `axe-results.json`. Les entrées `violations` font échouer le test. Les entrées `incomplete` demandent une vérification humaine.

Pour couvrir un autre état, ajoutez un test marqué `@a11y`, attendez que le contenu attendu soit visible puis appelez [`await expectAccessible(page)`](e2e/accessibility.ts). Aucune exception n’est configurée. Si une exception devient nécessaire, limitez-la à la règle et à l’élément concernés et documentez sa justification et le ticket de suivi dans le test.

Complétez l’analyse automatique par ces vérifications manuelles sur le build de production.

- **Clavier et focus** — Parcourez les contrôles avec Tab et Maj + Tab. Vérifiez que le focus reste visible, suit un ordre logique et ne se bloque pas. Testez Entrée, Espace et Échap selon le contrôle. Sur l’accueil, changez de thème, passez à l’autre langue et activez le compteur.
- **Lecteur d’écran** — Avec VoiceOver ou NVDA, rejoignez le repère principal sur `/fr` et vérifiez que « Bonjour le monde ! » est annoncé comme titre de niveau 1. Pour les parcours interactifs, vérifiez aussi les noms, les états et les messages d’erreur.

### Régressions visuelles avec Chromatic

La CI compile Storybook même sans compte Chromatic. Une fois activé, [Chromatic](https://www.chromatic.com/docs/github-actions/) compare le rendu des stories, dont `Pages/Home`, avec leurs références. Playwright reste chargé des parcours et de l’accessibilité des pages.

1. Associez votre dépôt GitHub à un projet Chromatic. Dans **Settings → Secrets and variables → Actions**, ajoutez le secret de dépôt `CHROMATIC_PROJECT_TOKEN`. Gardez sa valeur hors de Git.
2. Exécutez la CI sur `main` pour établir les premières références. La CI publie ensuite Storybook sur les pushs vers `main` et les PR internes. Les PR de forks et de Dependabot ne publient rien.
3. En cas d’écart, ouvrez le lien Chromatic depuis les contrôles de la PR ou les logs du job `storybook`. Corrigez la régression et poussez le correctif, ou acceptez les différences voulues dans Chromatic puis relancez les jobs en échec. La CI n’accepte aucun changement à votre place.

Pour publier depuis votre machine, définissez `CHROMATIC_PROJECT_TOKEN` dans votre environnement puis lancez `pnpm test:visual`. Pour vérifier les stories localement sans publication, utilisez `pnpm test:storybook`.

## Contribuer

Une correction, une idée ou une amélioration de la documentation ? Commencez par les [issues GitHub](https://github.com/Daikozi/starter/issues).
Le [guide de contribution](CONTRIBUTING.md) explique comment préparer une branche depuis un fork, vérifier vos changements et proposer une pull request.

## CI et mises à jour

Le [workflow GitHub Actions](.github/workflows/ci.yml) s’exécute sur les pull requests et les pushs vers `main`.

1. Sept jobs démarrent en parallèle. `gitleaks` analyse les commits entrants, `format` vérifie le formatage, `lint` exécute ESLint, `typecheck` vérifie les types et `knip` repère le code inutilisé. `vitest` lance les tests avec la couverture et `storybook` compile les stories pour la [revue visuelle](#régressions-visuelles-avec-chromatic).
2. Une fois ces contrôles réussis, `production` compile Next.js et lance Playwright sur ce build avec un serveur dédié au port 3100.
3. Le contrôle obligatoire `validate-and-build` vérifie tous les résultats, même si le build a été ignoré. Une étape requise ignorée fait échouer son job. Un job en échec, ignoré ou annulé empêche la fusion.

Dans **Actions**, téléchargez `vitest-coverage` pour consulter les rapports LCOV et Cobertura pendant sept jours. En cas d’échec de Playwright, les traces disponibles sont conservées trois jours dans `playwright-traces`. Le rapport HTML de couverture et le dossier `.next` restent sur la machine qui les génère.

### Vérifier une branche avant une PR

Sur un clone Git, installez les dépendances, Gitleaks et Chromium une fois avec les [versions du projet](#démarrage).

```bash
pnpm install --frozen-lockfile
pnpm secrets:install
pnpm exec playwright install chromium
```

Libérez le port 3100 et lancez `pnpm run check` à la racine du dépôt. La commande enchaîne les étapes suivantes et s’arrête au premier échec avec un code de sortie non nul. Elle renvoie `0` si tout réussit.

1. Gitleaks analyse les changements indexés, puis `pnpm validate` lance Prettier, ESLint, TypeScript et Knip.
2. Vitest mesure la couverture, puis teste les dates et les stories dans Chromium. Storybook compile ensuite le catalogue local.
3. Next.js compile l’application. Playwright démarre cette version sur `127.0.0.1:3100` et exécute les parcours et les tests d’accessibilité sans réutiliser le serveur de développement.

La [CI](.github/workflows/ci.yml) parallélise les contrôles, vérifie le titre de la PR et analyse les commits entrants. En local, les tests des stories s’ajoutent au build Storybook. Les rapports restent sur la machine et la commande ne publie rien sur Chromatic.

Pour analyser aussi les commits de votre branche depuis `origin/main`, utilisez un clone avec l’historique complet et lancez cette commande.

```bash
node scripts/gitleaks.js range "$(git rev-parse origin/main)" "$(git rev-parse HEAD)"
```

Pour vérifier une évolution de la CI, utilisez une PR de test. Faites échouer un contrôle, puis simulez une étape requise ignorée avec `if: false` sur sa commande. Dans les deux cas, vérifiez que `production` est ignoré et que `validate-and-build` bloque la fusion. Rétablissez le workflow et vérifiez les neuf jobs sur la PR, puis sur l’événement `push` du commit de fusion dans **Actions**.

### Versions du starter

Utilisez `fix:` pour un correctif, `feat:` pour un ajout compatible et `feat!:` pour une rupture. Conservez le numéro du ticket après le préfixe, par exemple `feat: [ST-42] Ajouter la recherche`. [Release Please](docs/release-please.md) prépare la version et le changelog dans une PR dédiée. Sa fusion déclenche la publication sur GitHub.

### Politique Renovate

Une fois activé, [Renovate](renovate.json) regroupe les dépendances par famille et ouvre les pull requests ordinaires entre minuit et 6 h, heure de Paris. Cinq peuvent être ouvertes simultanément.

| Mise à jour                                           | Fusion                              |
| ----------------------------------------------------- | ----------------------------------- |
| Correctif ou version mineure                          | Automatique après réussite de la CI |
| Maintenance du fichier de verrouillage le lundi       | Automatique après réussite de la CI |
| Version majeure ou changement de Node.js, npm ou pnpm | Manuelle après revue                |

Le délai de stabilité est de **14 jours**. [pnpm](pnpm-workspace.yaml) l’applique aussi aux dépendances indirectes, avec des exceptions ciblées pour les versions déjà verrouillées lors de sa mise en place. Les correctifs de sécurité peuvent passer en priorité sans attendre ces 14 jours. Les mêmes règles de fusion s’appliquent.

<details>
<summary><strong>Activer les contrôles et Renovate sur un nouveau dépôt GitHub</strong></summary>

1. Publiez la branche `main` et vérifiez que le premier passage de la CI réussit.
2. Dans **Settings → Rules → Rulesets**, importez le [fichier de protection de branche](.github/main.ruleset.json). Vérifiez que GitHub exige le succès de `validate-and-build` sur une branche à jour avant toute fusion.
3. Activez les Issues et les alertes Dependabot, puis accordez à [l’application Renovate](https://github.com/apps/renovate) l’accès au dépôt.
4. Dans les Issues, ouvrez le **Dependency Dashboard** pour suivre les mises à jour en attente.

Renovate gère directement les fusions. L’option de fusion automatique native de GitHub peut rester désactivée.

</details>

## Licence

Ce starter est distribué sous [licence MIT](LICENSE). Si vous en redistribuez une copie ou une partie substantielle, conservez les mentions de copyright et le texte de la licence.

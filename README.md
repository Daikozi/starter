# Starter Next.js

**Français** · [English](README.en.md)

**[Daikozi/starter](https://github.com/Daikozi/starter) est un projet public** pour démarrer une application Next.js avec un environnement reproductible, des conventions de code partagées et des mises à jour de dépendances automatisées.

La page d’accueil est volontairement minimale. Le projet fournit déjà l’App Router, TypeScript en mode strict, Tailwind CSS et Turbopack. Les [consignes pour les agents](AGENTS.md) et les contrôles de qualité accompagnent le code dès le premier changement.

[Démarrage](#démarrage) · [Personnalisation](#personnalisation) · [Commandes](#commandes) · [Contribuer](#contribuer) · [CI et mises à jour](#ci-et-mises-à-jour) · [Licence](#licence)

## Démarrage

```bash
git clone https://github.com/Daikozi/starter.git
cd starter
```

Utilisez les versions exactes de **Node.js**, **npm** et **pnpm** indiquées dans le champ `engines` de [package.json](package.json). Le [contrôle de l’environnement](scripts/check-env.js) signale tout écart avant l’installation ou le démarrage.

- **Avec Volta**, Node.js et npm sont sélectionnés automatiquement dans le dossier du projet.
- **Avec nvm**, exécutez `nvm install` puis `nvm use` pour charger la version de Node.js indiquée dans [.nvmrc](.nvmrc).
- **Pour les dépendances et les scripts**, utilisez pnpm. Sa version est fixée dans le champ `packageManager`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Ouvrez [localhost:3000](http://localhost:3000), puis remplacez « Hello world! » dans [app/page.tsx](app/page.tsx). La page se met à jour automatiquement.

Avant le premier commit, lancez `pnpm secrets:install` pour installer Gitleaks dans le projet. Le [guide des hooks Git](CONTRIBUTING.md#hooks-git) décrit les contrôles avant commit et push.

## Personnalisation

| Pour modifier…                                | Commencez par…                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------- |
| Le nom du projet                              | Le champ `name` de [package.json](package.json)                                       |
| Le titre, la description et la langue du site | [app/layout.tsx](app/layout.tsx)                                                      |
| La page d’accueil                             | [app/page.tsx](app/page.tsx)                                                          |
| Les styles globaux et Tailwind CSS            | [app/globals.css](app/globals.css)                                                    |
| Les alias et les conventions d’import         | [tsconfig.json](tsconfig.json), [ESLint](eslint.config.js) et [Prettier](.prettierrc) |

L’alias `@/` pointe vers la racine du projet. Dans un même dossier, utilisez un import relatif comme `./Button`.
ESLint interdit l’import direct de `next/link`. Avant d’ajouter des liens internes, créez votre composant `Link` et adaptez la règle à son emplacement, ou autorisez `next/link` dans [la configuration ESLint](eslint.config.js).

> [!NOTE]
> Le dépôt GitHub est public. Le champ `"private": true` de `package.json` empêche la publication accidentelle du projet sur npm.

## Commandes

| Commande              | Utilité                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `pnpm dev`            | Lancer le serveur de développement                                                       |
| `pnpm format`         | Formater les fichiers et trier les imports                                               |
| `pnpm format:check`   | Vérifier le formatage sans modifier les fichiers                                         |
| `pnpm lint`           | Analyser le code avec ESLint. Ajouter `--fix` pour appliquer les corrections disponibles |
| `pnpm typecheck`      | Générer les types des routes Next.js et vérifier TypeScript                              |
| `pnpm validate`       | Vérifier le formatage, les règles ESLint et les types en une commande                    |
| `pnpm test`           | Exécuter les tests unitaires et les tests de composants avec Vitest                      |
| `pnpm test:coverage`  | Mesurer la couverture du code applicatif avec Vitest et V8                               |
| `pnpm test:watch`     | Relancer les tests concernés à chaque modification                                       |
| `pnpm test:e2e`       | Tester l’application dans Chromium avec Playwright                                       |
| `pnpm test:e2e:debug` | Parcourir un scénario pas à pas dans l’inspecteur Playwright                             |
| `pnpm build`          | Compiler l’application pour la production                                                |
| `pnpm start`          | Servir localement la dernière compilation de production                                  |

### Tests unitaires et tests de composants

Les deux suites Vitest utilisent le fuseau horaire UTC et l’alias `@/`. Elles fonctionnent sans serveur Next.js. Les fonctions `describe`, `it`, `expect` et `vi` sont disponibles sans import dans les tests.

| Suite    | Environnement                  | Fichiers par défaut        | Commande                     |
| -------- | ------------------------------ | -------------------------- | ---------------------------- |
| `server` | Node.js                        | `*.test.ts`, `*.test.js`   | `pnpm test --project server` |
| `client` | jsdom et React Testing Library | `*.test.tsx`, `*.test.jsx` | `pnpm test --project client` |

Le suffixe `.client` ou `.server` avant `.test` ou `.spec` a priorité sur l’extension. Par exemple, `storage.client.test.ts` peut accéder à `window` et `Header.server.test.tsx` peut tester un rendu sans DOM. Pour cibler un cas, lancez `pnpm test tests/tool-versions.test.ts -t "missing tools"`.

Avant chaque test, Vitest efface l’historique des appels des mocks et restaure les méthodes remplacées avec `vi.spyOn`. Dans la suite client, le [fichier de préparation](tests/setup-dom.ts) ajoute les assertions de jest-dom et React Testing Library démonte automatiquement les composants après chaque test.

Recherchez les éléments par rôle et nom accessible, comme dans les exemples de [rendu de la page d’accueil](tests/home.test.tsx) et de [navigation au clavier](tests/keyboard.test.tsx).

Réservez les parcours de navigation Next.js, les composants serveur asynchrones et les vérifications de mise en page à des tests de bout en bout dans un navigateur réel.

### Simuler une API avec MSW

Les suites Vitest `server` et `client` interceptent les appels HTTP avec MSW. Lancez `pnpm test tests/api.test.ts tests/greeting.test.tsx` pour voir les scénarios [Node.js](tests/api.test.ts) et [React](tests/greeting.test.tsx) fonctionner sans API externe.

1. Ajoutez les données fictives et le gestionnaire HTTP typé dans [tests/mocks/handlers.ts](tests/mocks/handlers.ts). Ajoutez la réponse par défaut à `handlers`. Ce module est réutilisable dans les exemples de composants.
2. Dans un test, importez `server` depuis `@/tests/mocks/server` et le scénario depuis `@/tests/mocks/handlers`. Avant la requête, appelez `server.use(greetingNetworkError)` pour simuler une panne ou `server.use(greetingSuccess(500))` pour retarder la réponse de 500 ms.
3. Vérifiez le résultat visible. Le [fichier de préparation](tests/setup-api.ts) rétablit les gestionnaires après chaque test. Une requête sans gestionnaire fait échouer le test, même si le composant intercepte l’erreur.

Gardez les simulations dans les tests et les exemples. Vitest utilise MSW sous Node.js, y compris avec jsdom. Aucun service worker n’est nécessaire dans `public/`.

### Couverture des tests

Lancez `pnpm test:coverage` pour afficher le résumé et ouvrez `coverage/index.html` pour repérer les lignes non exécutées. Le même dossier contient les rapports LCOV (`lcov.info`) et Cobertura (`cobertura-coverage.xml`). Git ignore ces fichiers. La commande `pnpm test` reste sans collecte de couverture.

La [configuration Vitest](vitest.config.ts) inclut les modules JavaScript et TypeScript de l’application, même ceux qu’aucun test n’importe. Elle exclut notamment les tests, les scripts d’outillage, les configurations et le code généré. Les parcours Playwright ne contribuent pas à cette mesure.

Au départ, Vitest couvre **40 % des lignes et des instructions** (2 sur 5) et **50 % des fonctions** (1 sur 2). Les tests exécutent `app/page.tsx` et laissent `app/layout.tsx` à 0 %. Les 100 % affichés pour les branches correspondent à 0 branche sur 0.

Pour la revue, nous proposons de maintenir au moins 40 % des lignes et des instructions et 50 % des fonctions. Ces seuils sont indicatifs. Réévaluez-les dès que l’application s’étoffe et fixez un seuil pour les branches après les premières conditions testables.

### Tests de bout en bout

Installez Chromium après le premier `pnpm install` et après chaque mise à jour de Playwright.

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

[Playwright](playwright.config.ts) réutilise le serveur local sur `http://127.0.0.1:3000` ou démarre `pnpm dev` si le port est libre. Le [scénario d’accueil](e2e/home.spec.ts) vérifie que la page répond et que le message « Hello world! » est visible dans la zone principale. Adaptez-le lorsque vous personnalisez la page.

Ouvrez le rapport avec `pnpm exec playwright show-report`. En cas d’échec, ouvrez la trace depuis le rapport ou lancez `pnpm exec playwright show-trace chemin/vers/trace.zip`. Les traces excluent les captures d’écran, les instantanés du DOM, les sources et les pièces jointes. Les actions et les messages d’erreur peuvent contenir des valeurs saisies. Utilisez uniquement des données fictives.

## Contribuer

Une correction, une idée ou une amélioration de la documentation ? Commencez par les [issues GitHub](https://github.com/Daikozi/starter/issues).
Le [guide de contribution](CONTRIBUTING.md) explique comment préparer une branche depuis un fork, vérifier vos changements et proposer une pull request.

## CI et mises à jour

Le [workflow GitHub Actions](.github/workflows/ci.yml) s’exécute sur les pull requests et les pushs vers `main`.

1. Cinq jobs démarrent en parallèle. `gitleaks` analyse les commits entrants, `format` vérifie le formatage, `lint` exécute ESLint, `typecheck` vérifie les types et `vitest` lance les tests avec la couverture.
2. Après cinq succès, `production` compile Next.js et lance Playwright sur ce build avec un serveur dédié au port 3100.
3. Le contrôle obligatoire `validate-and-build` vérifie les six résultats, même si le build a été ignoré. Une étape requise ignorée fait échouer son job. Un job en échec, ignoré ou annulé empêche la fusion.

Dans **Actions**, téléchargez `vitest-coverage` pour consulter les rapports LCOV et Cobertura pendant sept jours. En cas d’échec de Playwright, les traces disponibles sont conservées trois jours dans `playwright-traces`. Le rapport HTML de couverture et le dossier `.next` restent sur la machine qui les génère.

Pour vérifier localement une branche issue de `origin/main`, lancez ces commandes.

```bash
pnpm install --frozen-lockfile
pnpm secrets:install
node scripts/gitleaks.js range "$(git rev-parse origin/main)" "$(git rev-parse HEAD)"
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test:coverage
pnpm build
pnpm exec playwright install chromium
CI=true pnpm test:e2e
```

Pour vérifier une évolution de la CI, utilisez une PR de test. Faites échouer un contrôle, puis simulez une étape requise ignorée avec `if: false` sur sa commande. Dans les deux cas, vérifiez que `production` est ignoré et que `validate-and-build` bloque la fusion. Rétablissez le workflow et vérifiez les sept jobs sur la PR, puis sur l’événement `push` du commit de fusion dans **Actions**.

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

# Contribuer au starter Next.js

**Français** · [English](CONTRIBUTING.en.md)

Les corrections, les exemples et les améliorations de la documentation sont les bienvenus. Vous pouvez contribuer en français ou en anglais. Un ticket bien documenté est déjà une contribution.

## 1. Partir d’un ticket

Consultez les [issues existantes](https://github.com/Daikozi/starter/issues). Si le sujet est déjà suivi, complétez le ticket et indiquez que vous souhaitez vous en charger. Sinon, [ouvrez une issue](https://github.com/Daikozi/starter/issues/new/choose).

- **Bug** — Précisez les étapes de reproduction, le résultat attendu, le résultat observé et les versions utilisées.
- **Évolution** — Décrivez le problème, donnez un exemple d’usage et indiquez comment vérifier le résultat. Pour un changement d’architecture, discutez de l’approche avant de commencer.
- **Documentation** — Indiquez la page concernée et le passage à clarifier.

Ne publiez jamais de secrets, de données personnelles ou de détails permettant d’exploiter une faille dans une issue publique.

## 2. Nommer la contribution

Utilisez le numéro attribué par GitHub dans le dépôt d’origine. Pour l’issue **#42**, le préfixe est **ST-42**, même si la pull request reçoit un autre numéro.

| Élément                               | Exemple                              |
| ------------------------------------- | ------------------------------------ |
| Titre de l’issue après création       | `[ST-42] Ajouter la recherche`       |
| Branche                               | `st-42`                              |
| Premier commit, PR et titre du squash | `feat: [ST-42] Ajouter la recherche` |
| Clôture dans la description de la PR  | `Closes #42`                         |

Placez le type de changement avant le titre complet du ticket. Si vous ne pouvez pas renommer l’issue, ajoutez vous-même son identifiant au titre du commit et de la PR.

- `fix:` corrige un défaut, `feat:` ajoute une fonctionnalité compatible et `feat!:` introduit une rupture. En cas de rupture, expliquez la migration dans la PR.
- Pour un changement sans impact sur la version, utilisez `docs:`, `chore:`, `test:`, `ci:` ou `refactor:`.

Sur `st-N`, le hook `commit-msg` vérifie hors ligne le type, le numéro du ticket et la présence d’un titre sur le premier commit. Il ignore les fusions et laisse les commits de suivi libres. La CI vérifie aussi le titre de la PR, y compris après modification.

Lors de la revue, comparez le titre avec celui du ticket et vérifiez que le type reflète toute la contribution. Pour la fusion par squash, reprenez le titre validé de la PR. [Release Please](docs/release-please.md) lit le message qui arrive sur `main`.

## 3. Préparer la branche

Sans accès en écriture, [créez un fork](https://github.com/Daikozi/starter/fork). Remplacez `VOTRE-COMPTE` par votre identifiant et `42` par le numéro de l’issue.

```bash
git clone https://github.com/VOTRE-COMPTE/starter.git
cd starter
git remote add upstream https://github.com/Daikozi/starter.git
git fetch upstream
git switch --no-track -c st-42 upstream/main
```

Avec un accès en écriture au dépôt d’origine, utilisez `git fetch origin` puis `git switch --no-track -c st-42 origin/main` depuis votre copie locale.

Suivez les [prérequis du README](README.md#démarrage), puis lancez le projet.

```bash
pnpm install --frozen-lockfile
pnpm secrets:install
pnpm dev
```

## 4. Vérifier les changements

### Hooks Git

Sur un clone neuf, pnpm active Husky. Vérifiez que `git config --get core.hooksPath` renvoie `.husky/_`. Si les hooks sont absents, lancez `pnpm run prepare`. Si seul VS Code échoue, vérifiez que son environnement Git trouve Node.js. Vous pouvez initialiser votre gestionnaire de versions dans `~/.config/husky/init.sh`.

- **Avant le commit**, Gitleaks analyse les changements indexés. Puis lint-staged applique ESLint et Prettier aux fichiers JS, TS et TSX, et Prettier aux fichiers Markdown, JSON, CSS et YAML. Gitleaks vérifie à nouveau l’index après les corrections. Relisez le résultat avec `git diff --cached` si une vérification échoue.
- **Avant le push**, Gitleaks vérifie chaque plage de commits sortants. Pour une nouvelle branche ou une référence distante inconnue, il parcourt tout l’historique accessible depuis la référence locale. Sur un clone superficiel, lancez d’abord `git fetch --unshallow`.
  Knip analyse ensuite le répertoire de travail, y compris les changements non commités. En cas de blocage, lancez `pnpm knip` pour reproduire le diagnostic. La CI refait cette analyse sur le code envoyé.

### Secrets

`pnpm secrets:install` télécharge la version de Gitleaks fixée dans [le script](scripts/gitleaks.js), vérifie l’empreinte SHA-256 et extrait le binaire avec `tar` dans le cache local de `node_modules`. Relancez cette commande si le cache a été supprimé ou si la version change. `pnpm secrets:check` vérifie uniquement les changements indexés, sans les modifier.

En cas d’alerte, retirez la valeur de l’index et de **chaque commit concerné** avant de réessayer. Si elle a été exposée, révoquez-la immédiatement auprès du fournisseur, générez une nouvelle valeur et prévenez les responsables en privé. Ne copiez aucune valeur sensible dans un ticket.

Les contrôles locaux peuvent être désactivés et aucun détecteur ne reconnaît tous les secrets. La CI analyse aussi les commits des PR et les pushs sur `main`. Conservez les secrets dans des fichiers locaux ignorés par Git et réservez `NEXT_PUBLIC_*` aux données publiques.

### Revue locale

- Limitez la PR au sujet du ticket. Utilisez pnpm et joignez `pnpm-lock.yaml` si les dépendances changent.
- Si vous modifiez une page bilingue, mettez à jour les deux versions.
- Décrivez comment reproduire le comportement corrigé. Ajoutez un test automatisé si le projet dispose déjà des outils adaptés.

Avant le premier commit, relisez les fichiers modifiés et les nouveaux fichiers dans le panneau **Contrôle de code source** de VS Code. Si vous travaillez avec un agent, il doit attendre votre accord explicite avant chaque commit, conformément à [AGENTS.md](AGENTS.md).

Installez Chromium avec `pnpm exec playwright install chromium`, puis libérez le port 3100. Avant chaque PR, lancez [`pnpm run check`](README.md#vérifier-une-branche-avant-une-pr). Corrigez la première erreur signalée et relancez la commande jusqu’à ce qu’elle réussisse.

## 5. Proposer la pull request

Après avoir créé vos commits, publiez la branche avec `git push -u origin st-42`. Ouvrez une PR vers `Daikozi/starter:main`. Résumez les changements et précisez les vérifications effectuées et leurs limites. Pour une modification visuelle, joignez une capture d’écran si elle aide à la revue.

Si la PR termine le ticket, écrivez `Closes #42` dans sa description. Pour une contribution partielle, utilisez `Refs #42` afin de laisser le ticket ouvert.

La revue, les tests et la validation ont lieu **avant la fusion**. Le contrôle `validate-and-build` doit réussir sur une branche à jour. Pour ce starter, la fusion dans `main` vaut livraison. GitHub ferme le ticket lié par `Closes` et déplace sa carte dans **Terminé**. Aucun accès au Kanban privé n’est nécessaire pour contribuer.

## Licence

Proposez uniquement du contenu que vous avez le droit de partager sous la [licence MIT du projet](LICENSE). Pour du code tiers, précisez sa provenance dans la PR et conservez les mentions requises.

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

| Élément                                    | Exemple                        |
| ------------------------------------------ | ------------------------------ |
| Titre de l’issue après création            | `[ST-42] Ajouter la recherche` |
| Branche                                    | `st-42`                        |
| Premier commit et titre de la pull request | `[ST-42] Ajouter la recherche` |
| Clôture dans la description de la PR       | `Closes #42`                   |

Si vous ne pouvez pas renommer le ticket, reprenez son titre avec le préfixe dans le premier commit et la pull request. Les commits suivants peuvent décrire chaque correction séparément.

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
pnpm dev
```

## 4. Vérifier les changements

### Hooks Git

Sur un clone neuf, pnpm active Husky. Vérifiez que `git config --get core.hooksPath` renvoie `.husky/_`. Si les hooks sont absents, lancez `pnpm run prepare`. Si seul VS Code échoue, vérifiez que son environnement Git trouve Node.js. Vous pouvez initialiser votre gestionnaire de versions dans `~/.config/husky/init.sh`.

### Revue locale

- Limitez la PR au sujet du ticket. Utilisez pnpm et joignez `pnpm-lock.yaml` si les dépendances changent.
- Si vous modifiez une page bilingue, mettez à jour les deux versions.
- Décrivez comment reproduire le comportement corrigé. Ajoutez un test automatisé si le projet dispose déjà des outils adaptés.

Avant le premier commit, relisez les fichiers modifiés et les nouveaux fichiers dans le panneau **Contrôle de code source** de VS Code. Si vous travaillez avec un agent, il doit attendre votre accord explicite avant chaque commit, conformément à [AGENTS.md](AGENTS.md).

```bash
pnpm validate
pnpm build
```

## 5. Proposer la pull request

Après avoir créé vos commits, publiez la branche avec `git push -u origin st-42`. Ouvrez une PR vers `Daikozi/starter:main`. Résumez les changements et précisez les vérifications effectuées et leurs limites. Pour une modification visuelle, joignez une capture d’écran si elle aide à la revue.

Si la PR termine le ticket, écrivez `Closes #42` dans sa description. Pour une contribution partielle, utilisez `Refs #42` afin de laisser le ticket ouvert.

La revue, les tests et la validation ont lieu **avant la fusion**. Le contrôle `validate-and-build` doit réussir sur une branche à jour. Pour ce starter, la fusion dans `main` vaut livraison. GitHub ferme le ticket lié par `Closes` et déplace sa carte dans **Terminé**. Aucun accès au Kanban privé n’est nécessaire pour contribuer.

## Licence

Proposez uniquement du contenu que vous avez le droit de partager sous la [licence MIT du projet](LICENSE). Pour du code tiers, précisez sa provenance dans la PR et conservez les mentions requises.

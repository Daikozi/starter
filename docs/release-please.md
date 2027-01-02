# Versions et changelog

[English](release-please.en.md) · [Guide de contribution](../CONTRIBUTING.md)

[Release Please](https://github.com/googleapis/release-please-action) calcule la prochaine version du starter à partir des commits intégrés à `main`. Les équipes qui ont copié le dépôt peuvent consulter les notes de version pour choisir les changements à reprendre.

## Choisir le type

Sur une branche `st-N`, conservez le titre de l’issue après le type. Le premier commit, la PR et le commit de squash suivent la même convention. Exemples indépendants à partir de `0.1.0`.

| Titre                                            | Effet               | Version proposée |
| ------------------------------------------------ | ------------------- | ---------------- |
| `fix: [ST-42] Corriger le cache de CI`           | Correctif           | `0.1.1`          |
| `feat: [ST-42] Ajouter un rapport de couverture` | Ajout compatible    | `0.2.0`          |
| `feat!: [ST-42] Remplacer une commande publique` | Rupture             | `1.0.0`          |
| `docs: [ST-42] Préciser le démarrage`            | Documentation seule | Aucune           |

Le changement de plus fort impact l’emporte si plusieurs PR sont regroupées. Pour une rupture, expliquez la migration dans la PR. Pour inclure cette consigne dans les notes, ajoutez aussi un pied de message `BREAKING CHANGE: …` au commit de squash après une ligne vide.

## Publier après revue

1. Fusionnez la contribution par squash avec le titre validé. Vérifiez le message final proposé par GitHub, surtout si le titre a changé pendant la revue.
2. Sur chaque push vers `main`, le [workflow de version](../.github/workflows/release-please.yml) ouvre ou actualise une PR de version si nécessaire. Il met à jour `package.json`, [le manifeste](../.release-please-manifest.json) et `CHANGELOG.md`. Le changelog généré conserve le format de Release Please.
3. Relisez le numéro et les notes, en particulier les migrations. Conservez le titre, la branche et les étiquettes du robot. Si GitHub affiche **Approve workflows to run**, autorisez la CI. Attendez la réussite de `validate-and-build` sur une branche à jour.
4. **Fusionner la PR de version déclenche la publication.** Le workflow crée le tag `vX.Y.Z` et la release GitHub. Le package reste privé et aucune publication npm n’est exécutée.

## Configuration d’un dépôt

Le [fichier de configuration](../release-please-config.json) utilise la stratégie Node. Le manifeste fournit la version de départ même sans tag préalable. `bootstrap-sha` exclut l’historique jusqu’au commit indiqué inclus lors de la première publication. Si le tag initial est absent, le premier lien de comparaison du changelog peut pointer vers une référence inexistante.

Pour un nouveau dépôt, initialisez le manifeste à la même version que `package.json`. Supprimez `bootstrap-sha` pour inclure tout l’historique ou remplacez-le par le SHA du commit précédant la première contribution à publier. Retirez-le après la première publication.

Le workflow utilise `GITHUB_TOKEN`. Dans **Settings → Actions → General → Workflow permissions**, autorisez [la création et l’approbation de PR par Actions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository). Gardez les permissions par défaut en lecture seule. Seul le job de publication demande l’écriture sur le contenu, les issues et les PR. Il n’approuve et ne fusionne aucune PR.

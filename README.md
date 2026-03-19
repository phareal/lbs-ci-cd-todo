# Todo List CI Project

[![CI](https://github.com/votre_utilisateur/votre_repo/actions/workflows/ci.yml/badge.svg)](https://github.com/votre_utilisateur/votre_repo/actions)

Ceci est un projet d'exemple "Todo List" pour démontrer la mise en place d'une d'automatisation d'Intégration Continue (CI) avec GitHub Actions.

## Fonctionnalités
- Ajouter une tâche (titre requis)
- Marquer une tâche comme terminée (`completed`)
- Supprimer une tâche par son identifiant
- Mettre à jour le titre d'une tâche
- Récupérer uniquement les tâches terminées

## Scripts NPM
- `npm test` : Lance la suite de tests unitaires via Jest.
- `npm run test:coverage` : Lance les tests et génère le rapport de couverture.

## Intégration Continue (CI)
Le pipeline CI (configuré sous `.github/workflows/ci.yml`) s'exécute lors d'un `push` sur les branches `main` et `develop`, ou lors d'une Pull Request sur `main`. 

Le pipeline garantit que :
1. Les dépendances s'installent correctement avec Node.js 18.
2. Les tests unitaires (Jest) passent avec succès.
3. Le pourcentage de couverture de code global de l'application est **strictement supérieur à 80 %**.

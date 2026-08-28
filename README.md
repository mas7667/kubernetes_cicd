# Grade API — CI/CD et GitOps

API REST Express servant de projet de démonstration pour une chaîne CI/CD vers Kubernetes.

## Architecture

1. GitHub Actions teste l’API sous Node.js 22.
2. L’image Docker est publiée dans GitHub Container Registry avec le SHA du commit.
3. Le dépôt `mas7667/grade-api-gitops` reçoit le nouveau tag immuable.
4. Argo CD synchronise le manifeste Kubernetes.

## API

- `GET /health` — état de disponibilité
- `GET /grades` — liste des notes en mémoire
- `POST /grades` — création avec validation de `name`, `subject` et `score` (0 à 100)

## Développement

```bash
cd src
npm ci
npm test
npm start
```

## Sécurité opérationnelle

L’image finale utilise Node.js 22 Alpine, installe uniquement les dépendances de production et s’exécute avec l’utilisateur non privilégié `node`. Le pipeline n’insère aucun jeton dans une URL Git et ne force pas les mises à jour de branche.

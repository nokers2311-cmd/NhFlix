# NhFlix — catalogue React

Interface de catalogue cinéma construite avec React et Vite. Les affiches sont chargées depuis TMDB Images. Les favoris sont conservés dans le navigateur.

## Démarrer en local

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm run dev
```

## Construire pour la production

```bash
npm install
npm run build
```

Le site prêt à publier est généré dans le dossier `dist/`. Tester le résultat avec `npm run preview`.

## Déploiement en ligne

### Netlify
1. Envoyer ce dossier dans un dépôt GitHub/GitLab.
2. Dans Netlify, choisir **Add new site → Import an existing project** et connecter le dépôt.
3. Netlify détecte `netlify.toml` : commande `npm run build`, dossier publié `dist`.

### Vercel
1. Importer le dépôt dans Vercel.
2. Vercel détecte Vite et utilise `npm run build` avec `dist` comme dossier de sortie.

### Hébergement classique
Exécuter `npm install` puis `npm run build`, et transférer **le contenu de `dist/`** dans le dossier public de l'hébergeur (`public_html`, `www`, etc.).

## À savoir

Cette version est un catalogue/démonstrateur front-end : recherche, filtres, fiches et favoris sont fonctionnels. Elle ne contient pas de films complets, de comptes utilisateurs, de base de données ni de service de streaming. Pour proposer la lecture, ajouter des vidéos/bandes-annonces que tu possèdes ou que tu es autorisé à diffuser, ainsi qu'un backend si tu veux gérer des comptes et des données partagées. Les images d'affiches dépendent de la disponibilité du service d'images externe.

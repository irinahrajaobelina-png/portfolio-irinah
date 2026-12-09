# Rajaobelina Yuan Irinah — The Soft Dimension

Portfolio personnel de développeuse web et mobile, réalisé avec React 19, Vite 8, Motion et React Router.

## Commandes

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Structure

- `src/data/` : contenus éditoriaux (profil, projets, compétences, parcours, centres d’intérêt).
- `src/components/` : composants réutilisables (intro, navigation, curseur, cartes, animations).
- `src/sections/` : sections de la page d’accueil.
- `src/pages/` : accueil, étude de cas et page 404.
- `src/styles/` : design system global et modules CSS.
- `public/images/` : visuels SVG originaux et portrait remplaçable.

## Personnalisation

Remplacez `public/images/portrait-placeholder.svg` par une photographie réelle en conservant le même nom de fichier.
Ajoutez un projet en créant une entrée dans `src/data/projects.js` et un visuel dans `public/images/works/`.

## Déploiement

Le fichier `vercel.json` gère le routage des pages `/projets/:slug`. Importez le dépôt sur Vercel avec les valeurs par défaut de Vite (`build` : `npm run build`, sortie : `dist`).

# Resume AI

Application de création de CV avec suggestions de contenu générées par IA.

## Fonctionnalités

- Connexion avec Clerk et tableau de bord des CV
- Formulaires : profil, expériences, formation, compétences et langues
- Suggestions de texte avec Gemini
- Aperçu en direct, choix de la couleur, impression et partage

## Technologies

React, React Router, Clerk, Strapi, Gemini, Tailwind CSS, Radix UI.

## Installation

Créer un fichier `.env.local` :

```
VITE_CLERK_PUBLISHABLE_KEY=
VITE_GEMINI_API_KEY=
VITE_STRAPI_API_URL=http://localhost:1337/api
VITE_STRAPI_API_KEY=
```

Puis :

```bash
npm install
npm run dev
```

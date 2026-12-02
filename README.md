# Conversion React vers TypeScript

Petit projet pédagogique de conversion d'un composant React (JavaScript) vers **TypeScript**, avec un thème **rose clair** et des images décoratives.

## Aperçu

L'application affiche :

- un titre de bienvenue ;
- un composant `Greeting` typé avec une prop `name` ;
- un composant `Counter` (composant de classe) avec un état typé et un bouton d'incrémentation.

## Technologies

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter)

## Installation

```bash
npm install
```

## Scripts

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Vérifie les types et génère le build de production |
| `npm run lint` | Analyse le code avec Oxlint |
| `npm run preview` | Prévisualise le build de production |

## Structure du projet

```
src/
├── assets/              # Images décoratives
├── components/
│   ├── Counter.tsx      # Compteur (composant de classe)
│   └── Greeting.tsx     # Message de bienvenue (composant fonction)
├── App.css              # Styles des composants
├── App.tsx              # Composant racine
├── index.css            # Thème global (palette rose)
└── main.tsx             # Point d'entrée
```

## Personnalisation du thème

Les couleurs sont centralisées dans les variables CSS de `src/index.css` :

```css
:root {
  --pink-500: #e5679a;
  --pink-600: #d1477f;
  /* ... */
}
```

Modifiez ces variables pour adapter la teinte rose à votre goût.

## Auteur

Nabiha Guelleh

# StudyFlow 🎓

> **Organisez vos études, gérez vos tâches et gardez vos notes au même endroit.**

StudyFlow est une application web de productivité pour étudiants, réalisée avec **React.js (Create React App)**, **React Router DOM** et **Redux Toolkit**. Projet du module M204 « Développer en FrontEnd » (OFPPT – DEVOWFS).

## Fonctionnalités

- **Authentification** (simulation locale) : Login (afficher/masquer le mot de passe, « Se souvenir de moi »), Register (validation, email unique), Mot de passe oublié (réinitialisation locale).
- **Dashboard (page d'accueil)** : message de bienvenue, date, statistiques, tâches et notes récentes, progression, actions rapides.
- **3 CRUD complets** : Matières, Tâches (recherche, filtres statut/priorité, tri par échéance, retards signalés, marquer comme terminée), Notes (recherche, organisation par matière).
- **About / Manuel d'utilisation**.
- **Routes publiques et protégées**, déconnexion, données séparées par utilisateur.
- **Persistance LocalStorage** : utilisateurs, session, matières, tâches, notes.
- **Design responsive** (sidebar repliable sur mobile).

## Technologies

HTML5 · CSS3 · JavaScript · React.js · React Router DOM · Redux Toolkit · React Redux · LocalStorage (aucun backend).

## Installation et lancement

Prérequis : [Node.js](https://nodejs.org) 16 ou plus récent.

```bash
npm install
npm start
```

L'application s'ouvre sur http://localhost:3000.

Autres commandes : `npm run build` (build de production), `npm run deploy` (publication GitHub Pages).

## Structure du projet

```text
studyflow/
├── public/                 index.html, favicon
└── src/
    ├── app/store.js        store Redux (configureStore) + persistance LocalStorage
    ├── features/           slices Redux : auth, subjects, tasks, notes
    ├── components/         Sidebar, Navbar, Layout, Modal, StatCard, EmptyState...
    ├── pages/              Login, Register, ForgotPassword, Dashboard, Subjects, Tasks, Notes, About
    ├── routes/AppRoutes.jsx
    ├── context/            notifications (toasts)
    ├── utils/              storage.js, helpers.js
    ├── styles/             CSS par page + global.css
    ├── App.jsx
    └── index.js
```

## Déploiement sur GitHub Pages

1. Créez un dépôt GitHub (ex. `studyflow`) et envoyez le projet :
   ```bash
   git init
   git add .
   git commit -m "StudyFlow"
   git branch -M main
   git remote add origin https://github.com/VOTRE-NOM/studyflow.git
   git push -u origin main
   ```
2. Publiez :
   ```bash
   npm run deploy
   ```
   (utilise le paquet `gh-pages` : build puis envoi du dossier `build` sur la branche `gh-pages`).
3. Sur GitHub : **Settings → Pages → Source : branche `gh-pages` / racine**.
4. Le site sera disponible sur `https://VOTRE-NOM.github.io/studyflow/`.

Le champ `"homepage": "."` de `package.json` rend les chemins relatifs : cela fonctionne quel que soit le nom du dépôt. L'application utilise **`HashRouter`** (URLs de type `/#/dashboard`), ce qui permet de **rafraîchir n'importe quelle page** sur GitHub Pages sans erreur 404.

## Remarque de sécurité

L'authentification via LocalStorage est une **simulation pédagogique** : les mots de passe sont stockés côté navigateur et ne constituent pas une sécurité de niveau production.

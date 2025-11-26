# Mon Portfolio

Un site web de portfolio construit avec Next.js, présentant mes compétences, projets et informations de contact.

## Fonctionnalités

- **Accueil** : Section d'introduction avec photo de profil.
- **À propos** : Informations personnelles et compétences.
- **Projets** : Galerie de projets avec images et descriptions.
- **Contact** : Formulaire de contact.
- **Navigation** : Menu de navigation entre les pages.
- **Responsive** : Design adaptatif pour mobile et desktop.
- **Styling** : Utilisation de modules CSS pour le styling.

## Technologies utilisées

- Next.js 16
- React 19
- CSS Modules
- Next.js Image component pour l'optimisation des images

## Démarrage

1. Installez les dépendances :
   ```bash
   npm install
   ```

2. Lancez le serveur de développement :
   ```bash
   npm run dev
   ```

3. Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Images

Ajoutez vos images dans le dossier `public/` :
- `profile.jpg` : Photo de profil
- `project1.jpg`, `project2.jpg`, etc. : Images des projets

## Déploiement

Ce projet peut être déployé facilement sur Vercel :

1. Poussez votre code sur GitHub.
2. Connectez votre dépôt à Vercel.
3. Déployez automatiquement.

Ou utilisez d'autres plateformes comme Netlify, Heroku, etc.

## Personnalisation

- Modifiez les contenus dans les fichiers `app/page.js`, `app/about/page.js`, etc.
- Ajustez les styles dans les fichiers `.module.css`.
- Ajoutez plus de projets dans `app/projects/page.js`.

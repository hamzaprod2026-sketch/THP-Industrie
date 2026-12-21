# THP INDUSTRIE — Site vitrine premium

## Lancer localement
Le projet est un site statique HTML/CSS/JavaScript sans étape de compilation.

- Ouvrir `index.html` dans un navigateur, ou
- Lancer un serveur local depuis ce dossier :
  - `python -m http.server 8000`
  - ouvrir `http://localhost:8000`

## Structure
- `index.html` : accueil
- `pages/` : pages éditoriales, produits, services, secteurs, références, actualités et contact
- `assets/css/style.css` : identité visuelle et responsive
- `assets/js/main.js` : navigation mobile, animations, formulaire
- `assets/images/IMAGE-SOURCES.md` : sources et crédits des photos

## Déploiement Vercel
1. Déposer le dossier dans un dépôt GitHub.
2. Dans Vercel, importer le dépôt.
3. Framework Preset : Other.
4. Build Command : laisser vide.
5. Output Directory : `.`.
6. Déployer.

## Informations à confirmer avant publication
- Les 12 noms d'entreprises de la page Références (la page officielle n'était pas lisible au moment de l'analyse).
- Les adresses email exactes publiées sur le site officiel.
- L'adresse détaillée du site industriel SAPINO.
- Les références techniques, marques, dimensions et disponibilités des produits.
- L'adresse de destination du formulaire de contact.
- La relation actuelle avec MULMIX (la publication fournie est datée de 2015).

## Images
Les photos repérées sur Unsplash sont des illustrations uniquement. Le téléchargement local n'a pas pu être exécuté depuis cet environnement réseau restreint. Voir `assets/images/IMAGE-SOURCES.md`. Les URL d'images devront être remplacées par les fichiers locaux `assets/images/` avant mise en production.

## Formulaire
Le formulaire ne prétend pas envoyer un email. L'intégration réelle doit être configurée avec une adresse confirmée et un service de traitement (backend ou service tiers).

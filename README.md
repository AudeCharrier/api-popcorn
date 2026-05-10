# 🍿 Popcorn API

API du projet Popcorn, une application type Allociné avec une interface inspirée de Netflix.

👉 Front : [GitHub - Popcorn](https://github.com/AudeCharrier/popcorn)<br>
👉 API : [GitHUb - api-popcorn](https://github.com/AudeCharrier/api-popcorn)<br>
👉 API déployée : [Render – api-popcorn](https://api-popcorn.onrender.com) <br>

⚠️ L’API est hébergée sur Render (offre gratuite) : le premier appel peut prendre environ 30 secondes.

<br>

## Contexte

Cette API a été créée pour alimenter une application de consultation de films.<br>

Elle fournit un ensemble de données statiques permettant d’afficher des références de cinémas.<br>

Les cinémas utilisés dans le projet sont issus des villes des développeurs et intégrés manuellement sous forme de données JSON.

<br>

## Stack technique
- Node.js 
- Express 
- cors 
- nodemon 
- Déploiement sur Render
<br>

## Architecture

- API Express
- Une seule route (/)
- Données statiques (pas de base de données)
- Retour unique en JSON contenant l’ensemble des données
- API de type “mock” pour alimenter le frontend
<br>

## Utilisation

Le frontend interroge la route racine. <br>
L’API renvoie l’ensemble des films avec leurs cinémas associés. <br>
L’affichage et les interactions sont gérés côté frontend

<br>

## Améliorations possibles

- Utilisation d’une vraie API de cinémas avec données dynamiques
- Filtrage des cinémas par ville sélectionnée par l’utilisateur
- Séparation des routes pour une architecture plus modulaire

<br>

## Gestion du projet

Projet réalisé en groupe dans le cadre de la formation.<br>

Il a permis de travailler :

- la structuration de données en JSON
- la logique frontend / backend
- la conception d’une application full-stack basique
- la consommation d’une API simple

## 📂 Installation

```bash
git clone https://github.com/AudeCharrier/api-popcorn
cd api-popcorn
npm install
```
<br> 

### Configuration

Le projet peut utiliser des variables d’environnement selon la configuration locale du serveur.<br>

Ces variables sont définies directement dans le projet ou dans un fichier .env à créer manuellement si nécessaire.

### Lancement du projet
```bash
node index.js
```
<br> 


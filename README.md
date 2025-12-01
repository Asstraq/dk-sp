# Food Express

Une API Node.js Express pour une application  de nourriture, fournissant l'authentification des utilisateurs, la gestion des restaurants et la gestion des menus.

## Fonctionnalités

- **Authentification des utilisateurs** :
  - Inscription avec validation des champs (email, username, password, role, answer)
  - Connexion avec génération de token JWT
  - Hachage sécurisé des mots de passe avec bcrypt
  - Réinitialisation du mot de passe avec question secrète

- **Gestion des utilisateurs** :
  - Récupération du profil utilisateur (propres données)
  - Mise à jour du profil utilisateur (propres données)
  - Suppression du profil utilisateur (propres données)
  - Récupération de tous les utilisateurs (admin uniquement)
  - Mise à jour d'un utilisateur par ID (admin ou propriétaire)
  - Suppression d'un utilisateur par ID (admin ou propriétaire)

- **Gestion des restaurants** :
  - Création de restaurant (admin uniquement)
  - Récupération de tous les restaurants (public, avec pagination et tri)
  - Récupération d'un restaurant par ID (public)
  - Mise à jour d'un restaurant (admin uniquement)
  - Suppression d'un restaurant (admin uniquement)

- **Gestion des menus** :
  - Création d'élément de menu (admin uniquement)
  - Récupération de tous les éléments de menu (public, avec pagination, tri et filtrage par catégorie)
  - Mise à jour d'un élément de menu (admin uniquement)
  - Suppression d'un élément de menu (admin uniquement)

- **Contrôle d'accès basé sur les rôles** :
  - Rôles : user (par défaut), admin
  - Middleware d'authentification pour protéger les routes
  - Middleware admin pour restreindre l'accès aux administrateurs

- **Sécurité et middleware** :
  - Authentification JWT avec expiration (7 jours)
  - Hachage des mots de passe avec bcrypt
  - Support CORS pour les requêtes cross-origin
  - Journalisation des requêtes avec Morgan
  - Gestion des erreurs 404

- **Base de données** :
  - Utilisation de MongoDB avec Mongoose ODM
  - Schémas pour User, Restaurant et Menu avec validations
  - Timestamps automatiques

- **Tests** :
  - Suite de tests complète avec Jest et Supertest
  - Tests pour contrôleurs, middleware et routes
  - Utilisation d'une base de données en mémoire pour les tests

- **API RESTful** :
  - Routes organisées par modules (auth, user, restaurant, menus)
  - Réponses JSON standardisées avec succès/erreur
  - Pagination et tri pour les listes
  - Validation des données d'entrée

## Pile Technologique

- **Backend** : Node.js, Express.js
- **Base de données** : MongoDB avec ODM Mongoose
- **Authentification** : JSON Web Tokens (JWT)
- **Sécurité** : bcryptjs pour le hachage des mots de passe
- **Middleware** : CORS, Morgan pour la journalisation
- **Tests** : Jest, Supertest
- **Développement** : Nodemon pour le redémarrage automatique

## Prérequis

- Node.js (version 14 ou supérieure)
- MongoDB (instance locale ou cloud)
- Gestionnaire de paquets npm 
## Installation

1. Clonez le dépôt :
   ```bash
   git clone <url-du-dépôt>
   cd food-express
   ```

2. Installez les dépendances :
   ```bash
   npm install
   ```

3. Configurez les variables d'environnement (voir la section Variables d'Environnement ci-dessous).

4. Démarrez le serveur MongoDB (si exécuté localement).

## Variables d'Environnement

Créez un fichier `.env` dans le répertoire racine avec les variables suivantes :

```env
PORT=8080
JWT_SECRET=votre_clé_secrète_jwt_ici
MONGODB_URI=mongodb://localhost:27017/food-express
```

- `PORT` : Le port sur lequel le serveur s'exécutera (par défaut : 8080)
- `JWT_SECRET` : Une clé secrète pour la signature des tokens JWT (gardez-la sécurisée)
- `MONGODB_URI` : Chaîne de connexion MongoDB

## Utilisation

Pour démarrer le serveur de développement :

```bash
npm run server
```

Le serveur démarrera sur le PORT spécifié (par défaut : 8080). Vous pouvez accéder à l'API à `http://localhost:8080`.

## Points de Terminaison API

### Authentification
- `POST /api/v1/auth/register` - Inscrire un nouvel utilisateur (champs requis : email, username, password, role, answer)
- `POST /api/v1/auth/login` - Connexion utilisateur (champs requis : email, password)

### Gestion des Utilisateurs
- `GET /api/v1/user/getUser` - Récupérer le profil utilisateur (authentifié)
- `GET /api/v1/user/getAll` - Récupérer tous les utilisateurs (admin uniquement)
- `PUT /api/v1/user/updateUser` - Mettre à jour le profil utilisateur (authentifié)
- `PUT /api/v1/user/update/:id` - Mettre à jour un utilisateur par ID (admin ou propriétaire)
- `POST /api/v1/user/resetPassword` - Réinitialiser le mot de passe (champs requis : email, newPassword, answer)
- `DELETE /api/v1/user/deleteUser` - Supprimer le profil utilisateur (authentifié)
- `DELETE /api/v1/user/delete/:id` - Supprimer un utilisateur par ID (admin ou propriétaire)

### Gestion des Restaurants
- `POST /api/v1/restaurant/create` - Créer un restaurant (admin uniquement, champs requis : name, address, phone, opening_hours)
- `GET /api/v1/restaurant/getAll` - Récupérer tous les restaurants (public, paramètres optionnels : sortBy, limit, page)
- `GET /api/v1/restaurant/get/:id` - Récupérer un restaurant par ID (public)
- `PUT /api/v1/restaurant/update/:id` - Mettre à jour un restaurant (admin uniquement)
- `DELETE /api/v1/restaurant/delete/:id` - Supprimer un restaurant (admin uniquement)

### Gestion des Menus
- `POST /api/v1/menus/create` - Créer un élément de menu (admin uniquement, champs requis : restaurant_id, name, price)
- `GET /api/v1/menus/getAll` - Récupérer tous les éléments de menu (public, paramètres optionnels : sortBy, limit, page, category)
- `PUT /api/v1/menus/update/:id` - Mettre à jour un élément de menu (admin uniquement)
- `DELETE /api/v1/menus/delete/:id` - Supprimer un élément de menu (admin uniquement)

### Route de Test
- `GET /api/v1/test` - Point de terminaison de test

### Racine
- `GET /` - Message de bienvenue

Pour une documentation API détaillée, consultez les fichiers de routes dans le répertoire `routes/`.

## Tests

Exécutez la suite de tests :

```bash
npm test
```

Les tests sont configurés pour utiliser un serveur MongoDB en mémoire pour l'isolation.

## Structure du Projet

```
food-express/
├── api-server/               # Serveur API séparé (documentation Swagger)
│   ├── auth.yaml             # Spécifications API pour l'authentification
│   ├── menus.yaml            # Spécifications API pour les menus
│   ├── package.json          # Dépendances du serveur API
│   ├── package-lock.json     # Verrouillage des dépendances
│   ├── restaurants.yaml      # Spécifications API pour les restaurants
│   ├── server.js             # Point d'entrée du serveur API
│   ├── swagger.yaml          # Configuration Swagger
│   └── users.yaml            # Spécifications API pour les utilisateurs
├── config/
│   └── db.js                 # Configuration de connexion à la base de données
├── controllers/
│   ├── authController.js     # Logique d'authentification
│   ├── controller.js         # Contrôleurs généraux
│   ├── menuController.js     # Gestion des menus
│   ├── restaurantController.js # Gestion des restaurants
│   └── userController.js     # Gestion des utilisateurs
├── middleware/
│   ├── adminMiddleware.js    # Middleware de rôle admin
│   └── authMiddleware.js     # Middleware d'authentification
├── models/
│   ├── menuModel.js          # Schéma d'élément de menu
│   ├── restaurantModel.js    # Schéma de restaurant
│   └── userModel.js          # Schéma d'utilisateur
├── routes/
│   ├── authRoutes.js         # Routes d'authentification
│   ├── menuRoutes.js         # Routes des menus
│   ├── restaurantRoutes.js   # Routes des restaurants
│   ├── routes.js             # Routes générales
│   └── userRoute.js          # Routes des utilisateurs
├── test/
│   ├── adminMiddleware.test.js
│   ├── app.test.js
│   ├── authController.test.js
│   ├── authMiddleware.test.js
│   ├── menuController.test.js
│   ├── restaurantController.test.js
│   ├── routes.test.js
│   ├── userController.test.js
│   └── userModel.test.js
├── utils/                    # Fonctions utilitaires
├── app.js                    # Configuration de l'application Express
├── main.js                   # Point d'entrée du serveur
├── package.json              # Dépendances et scripts
└── README.md                 # Ce fichier
```

#   d k - s p  
 
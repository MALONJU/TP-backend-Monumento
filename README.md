# Monumento API - TP Node.js

Ce projet implémente une API REST pour la gestion des monuments avec un système de favoris et des notifications WebSocket en temps réel.

## Fonctionnalités ajoutées

### 1. Système de favoris
- **Modèle Favorite** : Table de liaison Many-to-Many entre User et Monument
- **Routes API** :
  - `POST /api/favorites/:monumentId` - Ajouter un monument aux favoris
  - `DELETE /api/favorites/:monumentId` - Supprimer un monument des favoris
  - `GET /api/favorites` - Récupérer la liste des favoris de l'utilisateur

### 2. Notifications WebSocket
- **Notifications temps réel** : Envoi automatique d'une notification à tous les clients connectés lors de la création d'un nouveau monument
- **Format de notification** :
```json
{
  "event": "newMonument",
  "data": {
    "id": 15,
    "title": "Arc de Triomphe",
    "description": "Construit pour célébrer les victoires de Napoléon",
    "createdAt": "2025-09-19T10:15:00Z"
  }
}
```

## Installation et démarrage

1. **Installer les dépendances** :
```bash
npm install
```

2. **Configurer la base de données** :
- Créer une base de données MySQL nommée `monumento`
- Configurer les paramètres de connexion dans `src/db/sequelize.js`

3. **Démarrer le serveur** :
```bash
npm start
# ou en mode développement
npm run dev
```

Le serveur démarre sur `http://localhost:3000`

## Tests des fonctionnalités

### Test des routes API
1. Ouvrir `client/api-test.html` dans un navigateur
2. Obtenir un token JWT via la route `POST /api/login`
3. Entrer le token dans l'interface
4. Tester les opérations de favoris

### Test des notifications WebSocket
1. Ouvrir `client/websocket-test.html` dans un navigateur
2. Entrer un token JWT valide
3. Se connecter au WebSocket
4. Créer un nouveau monument via l'interface
5. Observer la notification reçue en temps réel

## Structure du projet

```
monumento-api/
├── src/
│   ├── models/
│   │   └── favorite.js          # Nouveau modèle Favorite
│   ├── routes/
│   │   ├── addFavorite.route.js # Route POST /favorites/:monumentId
│   │   ├── removeFavorite.route.js # Route DELETE /favorites/:monumentId
│   │   └── getFavorites.route.js # Route GET /favorites
│   ├── db/
│   │   └── sequelize.js         # Relations Many-to-Many ajoutées
│   └── socket/
│       └── index.js             # Notifications WebSocket
├── client/
│   ├── api-test.html            # Interface de test API
│   └── websocket-test.html      # Interface de test WebSocket
└── README.md
```

## Règles de validation

- Un même monument ne peut pas être ajouté deux fois par le même utilisateur
- Retour d'une erreur 400 si un doublon est tenté
- Toutes les erreurs sont gérées via la fonction `handleError`

## API Endpoints

### Authentification
- `POST /api/register` - Inscription
- `POST /api/login` - Connexion
- `POST /api/refresh-token` - Rafraîchir le token

### Monuments
- `GET /api/monuments` - Liste des monuments
- `GET /api/monuments/:id` - Détail d'un monument
- `POST /api/monuments` - Créer un monument (avec notification WebSocket)
- `PUT /api/monuments/:id` - Modifier un monument
- `DELETE /api/monuments/:id` - Supprimer un monument

### Favoris (Nouveau)
- `GET /api/favorites` - Mes favoris
- `POST /api/favorites/:monumentId` - Ajouter aux favoris
- `DELETE /api/favorites/:monumentId` - Supprimer des favoris

## Technologies utilisées

- **Node.js** avec Express.js
- **Sequelize** pour l'ORM
- **MySQL** pour la base de données
- **Socket.io** pour les WebSockets
- **JWT** pour l'authentification
- **Swagger** pour la documentation API



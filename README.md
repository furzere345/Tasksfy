<div align="center">

# 🗂️ Tasksfy

**Gestionnaire de tâches full-stack au design rétro minimaliste, pensé pour la rapidité et la confidentialité.**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/fr/docs/Web/JavaScript)

</div>

---

## 📖 À propos du projet

**Tasksfy** est une application web de productivité conçue pour offrir une expérience fluide et immédiate, sans friction à l'entrée. Contrairement aux gestionnaires classiques qui imposent la création d'un compte, Tasksfy isole automatiquement les données de chaque visiteur grâce à un identifiant unique persistant côté navigateur, synchronisé avec une base de données cloud.

Ce projet a été réalisé dans une démarche d'architecture logicielle propre (séparation stricte entre les **modèles**, les **services** métier, les **routes** REST et l'interface client).

---

## ✨ Fonctionnalités principales

- **🔐 Isolation multi-utilisateurs sans inscription :**
  - Génération automatique d'un identifiant unique (`crypto.randomUUID()`) lors de la première visite et sauvegarde persistante dans le `localStorage`.
  - Transmission sécurisée via l'en-tête HTTP personnalisé `x-user-id` sur chaque appel API afin de cloisonner strictement les données par utilisateur.
- **✅ Gestion complète des tâches (CRUD) :**
  - Création rapide via modale interactive, marquage comme terminée/non terminée (`PATCH`) et suppression instantanée (`DELETE`).
- **📁 Organisation par dossiers :**
  - Création et suppression de dossiers personnalisés.
  - Filtrage dynamique des tâches par dossier ou vue globale.
  - **Nettoyage en cascade :** la suppression d'un dossier supprime automatiquement toutes les tâches qui lui sont rattachées afin d'éviter les données orphelines.
- **⏰ Dates et heures limites (`Deadline`) :**
  - Planification précise (date et heure) à la création d'une tâche et mise en évidence visuelle des échéances dépassées.
- **🎨 Interface rétro minimaliste :**
  - Design soigné en HTML5/CSS3 pur sans framework lourd, garantissant un temps de chargement instantané.

---

## 🛠️ Stack Technique

| Couche | Technologies utilisées |
| :--- | :--- |
| **Front-end** | HTML5, CSS3 (design rétro), JavaScript Vanilla (`Fetch API`, `localStorage`, manipulation DOM) |
| **Back-end** | Node.js, Express.js (CommonJS, middlewares personnalisés, architecture Routes / Services) |
| **Base de données** | MongoDB Atlas (Cloud) & Mongoose (ODM, indexation par `userId`, relations `ObjectId`) |
| **Outils & Versioning** | Git, GitHub, `dotenv` |

---

## 🏗️ Architecture du projet

```text
tasksfy/
├── public/                     # Client Front-end (fichiers statiques)
│   ├── index.html              # Structure sémantique, barre de dossiers et modales
│   ├── style.css               # Feuille de style rétro et états visuels
│   └── app.js                  # Gestion de l'UUID, appels Fetch API et rendu dynamique
├── src/                        # Serveur Back-end (Node.js / Express)
│   ├── models/                 # Schémas et modèles Mongoose
│   │   ├── Folder.js           # Schéma Dossier (name, userId, timestamps)
│   │   └── Task.js             # Schéma Tâche (title, done, userId, folderId, deadline)
│   ├── route/                  # Définition des endpoints et validation HTTP
│   │   ├── folderRoutes.js     # Routes REST /api/folders
│   │   └── taskRoutes.js       # Routes REST /api/tasks
│   ├── services/               # Logique métier et accès aux données
│   │   ├── folders.js          # CRUD dossiers + suppression en cascade des tâches
│   │   └── tasks.js            # CRUD tâches filtrées par utilisateur
│   └── server.js               # Configuration Express, connexion MongoDB et démarrage
├── .env                        # Variables d'environnement (ignoré par Git)
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Installation et démarrage en local

### 1. Prérequis
- **[Node.js](https://nodejs.org/)** (version 18 ou supérieure recommandée)
- Un compte gratuit **[MongoDB Atlas](https://www.mongodb.com/atlas)** (ou une instance MongoDB locale)

### 2. Cloner le projet et installer les dépendances
```bash
git clone https://github.com/ton-pseudo/tasksfy.git
cd tasksfy
npm install
```

### 3. Configurer les variables d'environnement
Crée un fichier `.env` à la racine du projet et renseigne les paramètres suivants :
```env
PORT=3000
MONGODB_URI=mongodb+srv://<utilisateur>:<mot_de_passe>@<cluster>.mongodb.net/tasksfy?retryWrites=true&w=majority
```

### 4. Lancer le serveur
```bash
npm start
```
Ouvre ensuite ton navigateur à l'adresse **`http://localhost:3000`**.

---

## 🔌 Documentation de l'API REST

Toutes les routes `/api/*` sont protégées par un middleware vérifiant la présence de l'en-tête **`x-user-id`** (renvoie `400 Bad Request` s'il est absent).

### Tâches (`/api/tasks`)

| Méthode | Endpoint | Corps de requête (JSON) | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | — | Récupère toutes les tâches de l'utilisateur courant |
| `POST` | `/api/tasks` | `{ "title": "...", "folderId": "...", "deadline": "..." }` | Crée une nouvelle tâche (`folderId` et `deadline` optionnels) |
| `PATCH` | `/api/tasks/:id` | `{ "done": true }` | Met à jour l'état d'avancement d'une tâche |
| `DELETE` | `/api/tasks/:id` | — | Supprime définitivement une tâche |

### Dossiers (`/api/folders`)

| Méthode | Endpoint | Corps de requête (JSON) | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/folders` | — | Récupère la liste des dossiers de l'utilisateur |
| `POST` | `/api/folders` | `{ "name": "Travail" }` | Crée un nouveau dossier |
| `DELETE` | `/api/folders/:id` | — | Supprime un dossier et toutes les tâches qu'il contient |

---

## 🔮 Pistes d'amélioration

- [ ] Barre de progression dynamique affichant le pourcentage de tâches accomplies par dossier.
- [ ] Édition en ligne du titre et de la date limite d'une tâche existante.
- [ ] Authentification optionnelle (JWT / OAuth) pour synchroniser ses tâches sur plusieurs appareils.
- [ ] Mode sombre / thèmes rétro personnalisables.

---

## 👤 Auteur

**Sofiane Lachguer**  
Étudiant en 2ᵉ année de BUT Informatique — Recherche de stage en développement logiciel / web.

- GitHub : [@furzere345](https://github.com/furzere345)
Projet User Management
Application minimaliste de gestion d'utilisateurs avec formulaire d'inscription et recherche.

Stack technique
Backend: Python FastAPI + SQLite

Frontend: React + Tailwind CSS

Installation
Backend (FastAPI)
Créer un environnement virtuel :

cmd
Copier
Modifier
python -m venv venv
venv\Scripts\activate
Installer les dépendances :

cmd
Copier
Modifier
pip install -r requirements.txt
Lancer le serveur :

c
Copier
Modifier
python main.py
Ou si erreur : uvicorn main:app --reload

L'API sera disponible sur http://localhost:8000
Documentation interactive : http://localhost:8000/docs

Frontend (React)
Installer Node.js (version 18+ recommandée)

Créer l'application React :

cmd
Copier
Modifier
npx create-react-app frontend
cd frontend
Option A - Tailwind avec CDN (recommandé) :

Ajouter dans public/index.html avant </head> :

html
Copier
Modifier
<script src="https://cdn.tailwindcss.com"></script>
Option B - Tailwind local :

cmd
Copier
Modifier
npm install -D tailwindcss@3.3.0 postcss autoprefixer
Créer manuellement tailwind.config.js et postcss.config.js (fichiers fournis)

Ajouter les directives Tailwind à src/index.css

Remplacer le contenu de src/App.js par le code fourni

Lancer l'application :

cmd
Copier
Modifier
npm start
L'application sera disponible sur http://localhost:3000

Lancement du backend et frontend
Pour lancer l'application complète en local :

Dans un premier terminal :

cmd
Copier
Modifier
cd projet
venv\Scripts\activate
uvicorn main:app --reload
Dans un deuxième terminal :

cmd
Copier
Modifier
cd projet/frontend
npm start
Accès :

Backend (API) : http://localhost:8000

Frontend (UI) : http://localhost:3000

Lancement des tests
Backend
Si tu as des tests (par exemple dans un fichier test_main.py) et pytest dans tes dépendances :

cmd
Copier
Modifier
pytest
Frontend
Si tu utilises Create React App (CRA), tu peux lancer les tests avec :

cmd
Copier
Modifier
npm test
Cela ouvre l'interface interactive de tests (Jest).

Dépannage Windows
Erreur tailwindcss : Utilisez l'Option A (CDN) ou créez les fichiers manuellement

ERR_EMPTY_RESPONSE : Utilisez uvicorn main:app --reload au lieu de python main.py

Port occupé : Changez le port avec --port 8001

Fonctionnalités
Inscription : Création d'utilisateur avec nom, prénom, email (obligatoire) et téléphone (optionnel)

Recherche : Recherche par nom, prénom ou email

Validation : Email unique, validation côté serveur

Interface responsive avec Tailwind CSS

Structure des fichiers
bash
Copier
Modifier
projet/
├── main.py              # Backend FastAPI
├── requirements.txt     # Dépendances Python
├── users.db             # Base SQLite (créée automatiquement)
├── test_main.py         # (optionnel) Tests backend
└── frontend/
    ├── package.json     # Configuration React
    └── src/
        └── App.js       # Application React
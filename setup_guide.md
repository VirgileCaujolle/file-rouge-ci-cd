
# 🚀 Projet User Management

Application minimaliste de gestion d’utilisateurs avec formulaire d’inscription et moteur de recherche.

---

## 🧱 Stack Technique

- **Backend** : [FastAPI](https://fastapi.tiangolo.com/) + SQLite  
- **Frontend** : [React](https://reactjs.org/) + [Tailwind CSS](https://tailwindcss.com/)

---

## 🔧 Installation

### 🖥️ Backend (FastAPI)

1. Créer un environnement virtuel :

```bash
python -m venv venv
source venv/bin/activate  # ou venv\Scripts\activate sur Windows
```

2. Installer les dépendances :

```bash
pip install -r requirements.txt
```

3. Lancer le serveur :

```bash
python main.py
# ou si erreur :
uvicorn main:app --reload
```

📍 L’API est disponible sur : [http://localhost:8000](http://localhost:8000)  
📄 Documentation Swagger : [http://localhost:8000/docs](http://localhost:8000/docs)

---

### 🌐 Frontend (React)

1. Installer [Node.js](https://nodejs.org/) (version 18+ recommandée)

2. Créer l’application React :

```bash
npx create-react-app frontend
cd frontend
```

3. Intégrer Tailwind CSS :

#### ✅ Option A – Via CDN (rapide & simple)

Ajouter dans `public/index.html`, avant la balise `</head>` :

```html
<script src="https://cdn.tailwindcss.com"></script>
```

#### ⚙️ Option B – Installation locale (plus personnalisable)

```bash
npm install -D tailwindcss@3.3.0 postcss autoprefixer
npx tailwindcss init -p
```

- Configurer `tailwind.config.js` et `postcss.config.js` (fichiers fournis)
- Ajouter les directives suivantes dans `src/index.css` :

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

4. Démarrer l’application :

```bash
npm start
```

📍 Interface utilisateur disponible sur : [http://localhost:3000](http://localhost:3000)

---

## 🧪 Lancement de l'application complète (local)

- **Terminal 1 – Backend** :

```bash
cd projet
source venv/bin/activate  # ou venv\Scripts\activate
uvicorn main:app --reload
```

- **Terminal 2 – Frontend** :

```bash
cd projet/frontend
npm start
```

---

## ✅ Tests

### 🔬 Backend (avec pytest)

Assurez-vous que `pytest` est installé :

```bash
pip install pytest
pytest
```

### 🧪 Frontend (avec CRA)

```bash
npm test
```

Cela lance l’interface de test interactive (Jest).

---

## 🧭 Accès rapide

| Service   | Adresse                        |
|-----------|--------------------------------|
| API       | http://localhost:8000          |
| Frontend  | http://localhost:3000          |
| Docs API  | http://localhost:8000/docs     |

---

## ⚠️ Dépannage (Windows)

- **Erreur Tailwind** : utilisez l’option A (CDN) ou créez les fichiers à la main.
- **`ERR_EMPTY_RESPONSE`** : lancez avec `uvicorn main:app --reload`.
- **Port déjà utilisé** : changez de port `--port 8001`.

---

## 📦 Fonctionnalités

- ✅ Création d’utilisateur (nom, prénom, email, téléphone)
- 🔍 Recherche dynamique par nom, prénom ou email
- 🛡️ Validation d’email unique côté serveur
- 📱 Interface responsive avec Tailwind CSS

---

## 🗂️ Structure du projet

```bash
projet/
├── main.py              # Backend FastAPI
├── requirements.txt     # Dépendances Python
├── users.db             # Base SQLite (créée automatiquement)
├── test_main.py         # Tests backend (optionnel)
└── frontend/
    ├── package.json     # Dépendances React
    └── src/
        └── App.js       # Application React
```

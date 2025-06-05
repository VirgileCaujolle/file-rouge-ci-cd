🧾 Projet User Management
Application minimaliste de gestion d’utilisateurs avec formulaire d’inscription et recherche.

⚙️ Stack technique
Backend : FastAPI (Python) + SQLite

Frontend : React + Tailwind CSS

🧩 Installation locale (sans Docker)
🔁 Prérequis
Python 3.10+

Node.js 18+

pip & venv

🔧 Backend (FastAPI)
1. Créer l’environnement virtuel
bash
Copier
Modifier
python -m venv venv
# Windows :
venv\Scripts\activate
# macOS/Linux :
source venv/bin/activate
2. Installer les dépendances
bash
Copier
Modifier
pip install -r backend/requirements.txt
3. Lancer le serveur FastAPI
bash
Copier
Modifier
uvicorn backend.main:app --reload
API : http://localhost:8000

Docs Swagger : http://localhost:8000/docs

Frontend intégré (si buildé) : http://localhost:8000

🎨 Frontend (React)
1. Installer les dépendances
bash
Copier
Modifier
cd front
npm install
2. (Option A) Tailwind via CDN (simple)
Dans public/index.html, ajouter avant </head> :

html
Copier
Modifier
<script src="https://cdn.tailwindcss.com"></script>
3. (Option B) Tailwind local (personnalisable)
bash
Copier
Modifier
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
Dans tailwind.config.js :

js
Copier
Modifier
content: ["./src/**/*.{js,jsx,ts,tsx}"],
Dans src/index.css :

css
Copier
Modifier
@tailwind base;
@tailwind components;
@tailwind utilities;
4. Lancer le frontend en mode dev
bash
Copier
Modifier
npm start
Interface : http://localhost:3000

🧱 Build du frontend pour intégration backend
bash
Copier
Modifier
npm run build
cp -r build/* ../backend/static/
Ensuite, accède à l’interface via : http://localhost:8000

🐳 Lancement avec Docker (alternatif)
1. Construire et lancer
bash
Copier
Modifier
docker-compose up --build
2. Accès
Interface : http://localhost:8000

Docs API : http://localhost:8000/docs

🧪 Tests
Backend (avec pytest)
bash
Copier
Modifier
cd backend
pytest
Frontend (CRA)
bash
Copier
Modifier
cd front
npm test
Pour éviter l’interface interactive :

bash
Copier
Modifier
CI=true npm test -- --watchAll=false
🗂️ Structure des fichiers
csharp
Copier
Modifier
projet/
├── backend/
│   ├── main.py               # FastAPI app
│   ├── requirements.txt      # Dépendances
│   ├── test_main.py          # Tests backend
│   └── static/               # Build React
│       └── index.html
├── front/
│   ├── package.json
│   └── src/
│       └── App.js
├── docker-compose.yml
└── Dockerfile
🧯 Dépannage
Problème	Solution
ERR_EMPTY_RESPONSE	Utilise uvicorn backend.main:app --reload
port déjà utilisé	Changer le port avec --port 8001
ModuleNotFoundError	Active bien ton environnement virtuel
Frontend vide sur /	As-tu bien buildé et copié le front ?
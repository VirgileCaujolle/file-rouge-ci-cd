from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from contextlib import asynccontextmanager
import sqlite3
import os
import uvicorn

# Lifespan startup pour init DB
@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(title="User Management API", lifespan=lifespan)

# Middleware CORS (frontend local en dev)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # ou "*" pour autoriser tous les domaines
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount frontend static build
FRONTEND_PATH = "backend/static"
if os.path.isdir(FRONTEND_PATH):
    app.mount("/static", StaticFiles(directory=os.path.join(FRONTEND_PATH, "static")), name="static")

# Pydantic models
class UserCreate(BaseModel):
    nom: str
    prenom: str
    email: EmailStr
    telephone: Optional[str] = None

class User(BaseModel):
    id: int
    nom: str
    prenom: str
    email: str
    telephone: Optional[str] = None

# DB initialisation
def init_db():
    conn = sqlite3.connect('users.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nom TEXT NOT NULL,
            prenom TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            telephone TEXT
        )
    ''')
    conn.commit()
    conn.close()

def get_db_connection():
    conn = sqlite3.connect('users.db')
    conn.row_factory = sqlite3.Row
    return conn

# Endpoints API
@app.post("/users/", response_model=User)
async def create_user(user: UserCreate):
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO users (nom, prenom, email, telephone) VALUES (?, ?, ?, ?)",
            (user.nom, user.prenom, user.email, user.telephone)
        )
        conn.commit()
        user_id = cursor.lastrowid
        cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
        created_user = cursor.fetchone()
        return User(**dict(created_user))
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=400, detail="Email déjà utilisé")
    finally:
        conn.close()

@app.get("/users/", response_model=List[User])
async def search_users(q: Optional[str] = None):
    conn = get_db_connection()
    cursor = conn.cursor()
    if q:
        cursor.execute(
            "SELECT * FROM users WHERE nom LIKE ? OR prenom LIKE ? OR email LIKE ?",
            (f"%{q}%", f"%{q}%", f"%{q}%")
        )
    else:
        cursor.execute("SELECT * FROM users")
    users = cursor.fetchall()
    conn.close()
    return [User(**dict(user)) for user in users]

@app.get("/users/{user_id}", response_model=User)
async def get_user(user_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
    user = cursor.fetchone()
    conn.close()
    if not user:
        raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
    return User(**dict(user))

# Catch-all route: fallback vers index.html pour SPA
@app.get("/")
@app.get("/{full_path:path}")
async def serve_react_app(full_path: str = ""):
    index_path = os.path.join(FRONTEND_PATH, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"message": "Frontend non disponible. Build manquant ?"}


# Entrée script
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

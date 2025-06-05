import pytest
import os
import sqlite3
from fastapi.testclient import TestClient
from main import app

# Configuration du client de test
client = TestClient(app)

# Base de données de test
TEST_DB = "test_users.db"

@pytest.fixture(autouse=True)
def setup_test_db():
    """Fixture pour configurer une base de données de test propre avant chaque test"""
    # Sauvegarder la DB originale et utiliser une DB de test
    original_db = "users.db"
    
    # Supprimer la DB de test si elle existe
    if os.path.exists(TEST_DB):
        os.remove(TEST_DB)
    
    # Patcher temporairement la fonction get_db_connection pour utiliser la DB de test
    import main
    original_get_db = main.get_db_connection
    
    def get_test_db_connection():
        conn = sqlite3.connect(TEST_DB)
        conn.row_factory = sqlite3.Row
        return conn
    
    main.get_db_connection = get_test_db_connection
    
    # Initialiser la DB de test
    conn = sqlite3.connect(TEST_DB)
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
    
    yield
    
    # Nettoyer après le test
    main.get_db_connection = original_get_db
    if os.path.exists(TEST_DB):
        os.remove(TEST_DB)


def test_complete_user_workflow():
    """Test complet du workflow nominal : création, recherche, et récupération d'utilisateur"""
    
    # 1. Créer un utilisateur
    user_data = {
        "nom": "Dupont",
        "prenom": "Jean",
        "email": "jean.dupont@example.com",
        "telephone": "0123456789"
    }
    
    response = client.post("/users/", json=user_data)
    assert response.status_code == 200
    
    created_user = response.json()
    assert created_user["nom"] == user_data["nom"]
    assert created_user["prenom"] == user_data["prenom"]
    assert created_user["email"] == user_data["email"]
    assert created_user["telephone"] == user_data["telephone"]
    assert "id" in created_user
    user_id = created_user["id"]
    
    # 2. Récupérer l'utilisateur par son ID
    response = client.get(f"/users/{user_id}")
    assert response.status_code == 200
    
    retrieved_user = response.json()
    assert retrieved_user == created_user
    
    # 3. Rechercher tous les utilisateurs
    response = client.get("/users/")
    assert response.status_code == 200
    
    users_list = response.json()
    assert len(users_list) == 1
    assert users_list[0] == created_user
    
    # 4. Rechercher l'utilisateur par nom
    response = client.get("/users/?q=Dupont")
    assert response.status_code == 200
    
    search_results = response.json()
    assert len(search_results) == 1
    assert search_results[0] == created_user
    
    # 5. Rechercher l'utilisateur par email
    response = client.get("/users/?q=jean.dupont")
    assert response.status_code == 200
    
    search_results = response.json()
    assert len(search_results) == 1
    assert search_results[0] == created_user
    
    # 6. Créer un deuxième utilisateur pour tester la liste multiple
    user_data_2 = {
        "nom": "Martin",
        "prenom": "Marie",
        "email": "marie.martin@example.com"
    }
    
    response = client.post("/users/", json=user_data_2)
    assert response.status_code == 200
    created_user_2 = response.json()
    
    # 7. Vérifier que nous avons maintenant 2 utilisateurs
    response = client.get("/users/")
    assert response.status_code == 200
    
    users_list = response.json()
    assert len(users_list) == 2
    
    # 8. Recherche qui ne retourne qu'un seul utilisateur
    response = client.get("/users/?q=Marie")
    assert response.status_code == 200
    
    search_results = response.json()
    assert len(search_results) == 1
    assert search_results[0]["prenom"] == "Marie"
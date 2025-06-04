import React, { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:8000';

function App() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Charger tous les utilisateurs au démarrage
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async (query = '') => {
    setLoading(true);
    try {
      const url = query ? `${API_BASE}/users/?q=${encodeURIComponent(query)}` : `${API_BASE}/users/`;
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      } else {
        setMessage('Erreur lors du chargement des utilisateurs');
      }
    } catch (error) {
      setMessage('Erreur de connexion au serveur');
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers(searchQuery);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API_BASE}/users/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage('Utilisateur créé avec succès !');
        setFormData({ nom: '', prenom: '', email: '', telephone: '' });
        fetchUsers(); // Recharger la liste
      } else {
        const error = await response.json();
        // Gérer les erreurs de validation Pydantic
        if (error.detail && Array.isArray(error.detail)) {
          const errorMessages = error.detail.map(err => err.msg).join(', ');
          setMessage(`Erreur de validation: ${errorMessages}`);
        } else if (typeof error.detail === 'string') {
          setMessage(error.detail);
        } else {
          setMessage('Erreur lors de la création');
        }
      }
    } catch (error) {
      setMessage('Erreur de connexion au serveur');
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Gestion des Utilisateurs
        </h1>

        {/* Formulaire d'inscription */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Inscription d'un nouvel utilisateur</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom *
              </label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Nom de famille"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prénom *
              </label>
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Prénom"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="email@exemple.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0123456789"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-300 font-medium transition-colors"
              >
                {loading ? 'Création en cours...' : 'Créer l\'utilisateur'}
              </button>
            </div>
          </div>

          {message && (
            <div className={`mt-4 p-3 rounded-md ${
              message.includes('succès') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}
        </div>

        {/* Recherche d'utilisateurs */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Recherche d'utilisateurs</h2>
          
          <div className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Rechercher par nom, prénom ou email..."
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
              />
              <button
                type="button"
                onClick={handleSearch}
                className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 font-medium transition-colors"
              >
                Rechercher
              </button>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  fetchUsers();
                }}
                className="bg-gray-600 text-white px-4 py-3 rounded-md hover:bg-gray-700 font-medium transition-colors"
              >
                Tous
              </button>
            </div>
          </div>

          {/* Liste des utilisateurs */}
          {loading && <p className="text-center text-gray-600">Chargement...</p>}
          
          {!loading && users.length === 0 && (
            <p className="text-center text-gray-600">Aucun utilisateur trouvé</p>
          )}

          {!loading && users.length > 0 && (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">ID</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Nom</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Prénom</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Email</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Téléphone</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2 text-sm text-gray-900">{user.id}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{user.nom}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{user.prenom}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{user.email}</td>
                      <td className="px-4 py-2 text-sm text-gray-900">{user.telephone || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
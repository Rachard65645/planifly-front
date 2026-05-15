import React, { useState } from 'react';
import { useSalles } from '../hooks/useSalles';

const SallesPage = () => {
  const {
    salles,
    isLoading,
    error,
    successMessage,
    stats,
    filters,
    handleCreate,
    handleUpdate,
    handleDelete,
    setFilters,
    resetFilters
  } = useSalles();

  const [showForm, setShowForm] = useState(false);
  const [editingSalle, setEditingSalle] = useState(null);
  const [formData, setFormData] = useState({
    code: '',
    nom: '',
    capacite: '',
    typeSalle: '',
    equipements: '',
    statut: 'disponible'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = editingSalle
      ? await handleUpdate(editingSalle.id, formData)
      : await handleCreate(formData);

    if (result.success) {
      setShowForm(false);
      setEditingSalle(null);
      resetForm();
    }
  };

  const handleEdit = (salle) => {
    setEditingSalle(salle);
    setFormData({
      code: salle.code || '',
      nom: salle.nom || '',
      capacite: salle.capacite || '',
      typeSalle: salle.typeSalle || '',
      equipements: salle.equipements || '',
      statut: salle.statut || 'disponible'
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      code: '',
      nom: '',
      capacite: '',
      typeSalle: '',
      equipements: '',
      statut: 'disponible'
    });
  };

  const getStatutBadge = (statut) => {
    const badges = {
      disponible: 'bg-green-100 text-green-800',
      occupee: 'bg-red-100 text-red-800',
      maintenance: 'bg-yellow-100 text-yellow-800'
    };
    return badges[statut] || 'bg-gray-100 text-gray-800';
  };

  const getStatutLabel = (statut) => {
    const labels = {
      disponible: 'Disponible',
      occupee: 'Occupée',
      maintenance: 'En maintenance'
    };
    return labels[statut] || statut;
  };

  return (
    <div className="p-6">
      {/* En-tête */}
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text-primary">
          Gestion des Salles
        </h1>
        <p className="text-text-secondary mt-2">
          Gérez les salles et leur disponibilité
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <p className="text-text-secondary text-sm">Total salles</p>
          <p className="text-3xl font-bold text-primary mt-2">{stats.total}</p>
        </div>
        <div className="card">
          <p className="text-text-secondary text-sm">Disponibles</p>
          <p className="text-3xl font-bold text-success mt-2">{stats.disponibles}</p>
        </div>
        <div className="card">
          <p className="text-text-secondary text-sm">Occupées</p>
          <p className="text-3xl font-bold text-danger mt-2">{stats.occupees}</p>
        </div>
        <div className="card">
          <p className="text-text-secondary text-sm">Capacité totale</p>
          <p className="text-3xl font-bold text-secondary mt-2">{stats.capaciteTotale}</p>
        </div>
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-6 animate-fadeIn">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        </div>
      )}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-600 rounded-xl p-4 mb-6 animate-fadeIn">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {successMessage}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <input
            type="text"
            placeholder="Rechercher une salle..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 w-full sm:w-64"
          />
          <select
            value={filters.typeSalle}
            onChange={(e) => setFilters({ typeSalle: e.target.value })}
            className="px-4 py-2 border border-border rounded-xl"
          >
            <option value="">Tous les types</option>
            <option value="salle_cours">Salle de cours</option>
            <option value="amphitheatre">Amphithéâtre</option>
            <option value="laboratoire">Laboratoire</option>
            <option value="salle_informatique">Salle informatique</option>
            <option value="salle_reunion">Salle de réunion</option>
            <option value="bureau">Bureau</option>
            <option value="autre">Autre</option>
          </select>
          <select
            value={filters.statut}
            onChange={(e) => setFilters({ statut: e.target.value })}
            className="px-4 py-2 border border-border rounded-xl"
          >
            <option value="">Tous les statuts</option>
            <option value="disponible">Disponible</option>
            <option value="occupee">Occupée</option>
            <option value="maintenance">En maintenance</option>
          </select>
          {(filters.search || filters.typeSalle || filters.statut) && (
            <button
              onClick={resetFilters}
              className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary border border-border rounded-xl transition-colors"
            >
              Réinitialiser
            </button>
          )}
        </div>
        <button
          onClick={() => {
            resetForm();
            setEditingSalle(null);
            setShowForm(true);
          }}
          className="button-primary hover:button-primary-hover whitespace-nowrap"
        >
          + Nouvelle Salle
        </button>
      </div>

      {/* Formulaire */}
      {showForm && (
        <div className="card mb-8 animate-slideUp">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-heading font-semibold">
              {editingSalle ? 'Modifier la salle' : 'Nouvelle salle'}
            </h2>
            <button
              onClick={() => {
                setShowForm(false);
                setEditingSalle(null);
              }}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Code *
                </label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  required
                  placeholder="Ex: S101"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  placeholder="Ex: Salle de cours 101"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Capacité *
                </label>
                <input
                  type="number"
                  value={formData.capacite}
                  onChange={(e) => setFormData({ ...formData, capacite: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  required
                  min="1"
                  placeholder="Ex: 30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Type de salle
                </label>
                <select
                  value={formData.typeSalle}
                  onChange={(e) => setFormData({ ...formData, typeSalle: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20"
                >
                  <option value="">Sélectionner un type</option>
                  <option value="salle_cours">Salle de cours</option>
                  <option value="amphitheatre">Amphithéâtre</option>
                  <option value="laboratoire">Laboratoire</option>
                  <option value="salle_informatique">Salle informatique</option>
                  <option value="salle_reunion">Salle de réunion</option>
                  <option value="bureau">Bureau</option>
                  <option value="autre">Autre</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Statut
                </label>
                <select
                  value={formData.statut}
                  onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20"
                >
                  <option value="disponible">Disponible</option>
                  <option value="occupee">Occupée</option>
                  <option value="maintenance">En maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Équipements
                </label>
                <input
                  type="text"
                  value={formData.equipements}
                  onChange={(e) => setFormData({ ...formData, equipements: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  placeholder="Ex: Projecteur, Tableau blanc..."
                />
              </div>
            </div>
            <div className="flex gap-4 justify-end pt-4">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingSalle(null);
                }}
                className="px-6 py-2 border border-border rounded-xl hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="button-primary hover:button-primary-hover disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading && (
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                )}
                {isLoading ? 'Enregistrement...' : editingSalle ? 'Modifier' : 'Créer'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Liste des salles */}
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {salles.map((salle) => (
              <div key={salle.id} className="card hover:shadow-bold transition-all duration-300 animate-fadeIn group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary group-hover:text-secondary transition-colors">
                      {salle.nom || salle.code}
                    </h3>
                    <p className="text-sm text-text-secondary">{salle.code}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatutBadge(salle.statut)}`}>
                    {getStatutLabel(salle.statut)}
                  </span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text-secondary flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Capacité
                    </span>
                    <span className="text-sm font-medium">{salle.capacite} personne{salle.capacite > 1 ? 's' : ''}</span>
                  </div>
                  {salle.typeSalle && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-text-secondary flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        Type
                      </span>
                      <span className="text-sm font-medium capitalize">{salle.typeSalle.replace('_', ' ')}</span>
                    </div>
                  )}
                  {salle.equipements && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-text-secondary flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        Équipements
                      </span>
                      <span className="text-sm font-medium truncate max-w-[150px]" title={salle.equipements}>
                        {salle.equipements}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-4 border-t border-border">
                  <button
                    onClick={() => handleEdit(salle)}
                    className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-medium"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(salle.id)}
                    className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-medium"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>

          {salles.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <p className="text-text-secondary text-lg">Aucune salle trouvée</p>
              <button
                onClick={() => {
                  resetForm();
                  setEditingSalle(null);
                  setShowForm(true);
                }}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                Créer votre première salle
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SallesPage;
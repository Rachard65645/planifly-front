// src/utils/salleValidation.js

/**
 * Valider les données d'une salle
 */
export const validateSalleData = (data) => {
    const errors = {};

   
};

/**
 * Types de salle disponibles
 */
export const TYPES_SALLE = [
    { value: 'salle_cours', label: 'Salle de cours' },
    { value: 'amphitheatre', label: 'Amphithéâtre' },
    { value: 'laboratoire', label: 'Laboratoire' },
    { value: 'salle_informatique', label: 'Salle informatique' },
    { value: 'salle_reunion', label: 'Salle de réunion' },
    { value: 'bureau', label: 'Bureau' },
    { value: 'autre', label: 'Autre' }
];

/**
 * Statuts possibles pour une salle
 */
export const STATUTS_SALLE = [
    { value: 'disponible', label: 'Disponible', color: 'success' },
    { value: 'occupee', label: 'Occupée', color: 'danger' },
    { value: 'maintenance', label: 'En maintenance', color: 'warning' }
];

/**
 * Formater la capacité pour l'affichage
 */
export const formatCapacite = (capacite) => {
    // return `${capacite} personne${capacite > 1 ? 's' : ''}`;
};

/**
 * Obtenir la couleur du statut
 */
export const getStatutColor = (statut) => {
    const found = STATUTS_SALLE.find(s => s.value === statut);
    return found?.color || 'secondary';
};

/**
 * Obtenir le label du type de salle
 */
export const getTypeSalleLabel = (value) => {
    const found = TYPES_SALLE.find(t => t.value === value);
    return found?.label || value;
};
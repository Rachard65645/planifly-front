import { useEffect, useCallback } from 'react';
import useSalleStore from '../stores/salleStore/salleStore';

export const useSalles = () => {
    const {
        salles,
        selectedSalle,
        isLoading,
        error,
        successMessage,
        stats,
        filters,
        fetchSalles,
        fetchSalleById,
        createSalle,
        updateSalle,
        deleteSalle,
        setFilters,
        resetFilters,
        selectSalle,
        clearSelectedSalle,
        clearMessages,
        getFilteredSalles
    } = useSalleStore();

    // Charger les salles au montage du composant
    useEffect(() => {
        fetchSalles();
    }, []);

    // Gérer les messages d'erreur et de succès
    useEffect(() => {
        if (error) {
            // toast.error(error); // Si vous utilisez un système de toast
            console.error(error);
            const timer = setTimeout(() => clearMessages(), 5000);
            return () => clearTimeout(timer);
        }
    }, [error]);

    useEffect(() => {
        if (successMessage) {
            // toast.success(successMessage); // Si vous utilisez un système de toast
            const timer = setTimeout(() => clearMessages(), 3000);
            return () => clearTimeout(timer);
        }
    }, [successMessage]);

    const filteredSalles = getFilteredSalles();

    const handleCreate = useCallback(async (salleData) => {
        return await createSalle(salleData);
    }, [createSalle]);

    const handleUpdate = useCallback(async (id, salleData) => {
        return await updateSalle(id, salleData);
    }, [updateSalle]);

    const handleDelete = useCallback(async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cette salle ?')) {
            return await deleteSalle(id);
        }
        return { success: false, cancelled: true };
    }, [deleteSalle]);

    return {
        // State
        salles: filteredSalles,
        allSalles: salles,
        selectedSalle,
        isLoading,
        error,
        successMessage,
        stats,
        filters,

        // Actions
        fetchSalles,
        fetchSalleById,
        handleCreate,
        handleUpdate,
        handleDelete,
        setFilters,
        resetFilters,
        selectSalle,
        clearSelectedSalle,
        clearMessages,

        // Utilitaires
        refreshSalles: fetchSalles
    };
};
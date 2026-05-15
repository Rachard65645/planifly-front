import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import salleService from '../../services/salleService/salleService';

const useSalleStore = create(
    devtools(
        (set, get) => ({
            salles: [],
            selectedSalle: null,
            isLoading: false,
            error: null,
            successMessage: null,

            filters: {
                search: '',
                typeSalle: '',
                statut: '',
                capaciteMin: '',
                capaciteMax: ''
            },

            stats: {
                total: 0,
                disponibles: 0,
                occupees: 0,
                maintenance: 0,
                capaciteTotale: 0,
                typesSalle: {}
            },

            calculateStats: () => {
                const { salles } = get();

                const stats = {
                    total: salles.length,
                    disponibles: salles.filter(s => s.statut === 'disponible').length,
                    occupees: salles.filter(s => s.statut === 'occupee').length,
                    maintenance: salles.filter(s => s.statut === 'maintenance').length,
                    capaciteTotale: salles.reduce((sum, s) => sum + (s.capacite || 0), 0),
                    typesSalle: salles.reduce((acc, s) => {
                        if (s.typeSalle) {
                            acc[s.typeSalle] = (acc[s.typeSalle] || 0) + 1;
                        }
                        return acc;
                    }, {})
                };

                set({ stats });
            },

            /**
             * Obtenir les salles filtrées
             */
            getFilteredSalles: () => {
                const { salles, filters } = get();

                return salles.filter(salle => {
                    const matchSearch = !filters.search ||
                        salle.nom?.toLowerCase().includes(filters.search.toLowerCase()) ||
                        salle.code?.toLowerCase().includes(filters.search.toLowerCase());

                    const matchType = !filters.typeSalle ||
                        salle.typeSalle === filters.typeSalle;

                    const matchStatut = !filters.statut ||
                        salle.statut === filters.statut;

                    const matchCapaciteMin = !filters.capaciteMin ||
                        salle.capacite >= parseInt(filters.capaciteMin);

                    const matchCapaciteMax = !filters.capaciteMax ||
                        salle.capacite <= parseInt(filters.capaciteMax);

                    return matchSearch && matchType && matchStatut && matchCapaciteMin && matchCapaciteMax;
                });
            },

            // ============ ACTIONS ============

            /**
             * Récupérer toutes les salles
             */
            fetchSalles: async () => {
                set({ isLoading: true, error: null });
                try {
                    const response = await salleService.getAllSalles();

                    set({
                        salles: response.data || [],
                        isLoading: false,
                        successMessage: null
                    });

                    // Calculer les statistiques après avoir chargé les salles
                    get().calculateStats();

                    return { success: true };
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error.message || 'Erreur lors du chargement des salles'
                    });
                    return { success: false, error: error.message };
                }
            },

            /**
             * Récupérer une salle par ID
             */
            fetchSalleById: async (id) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await salleService.getSalleById(id);

                    set({
                        selectedSalle: response.data,
                        isLoading: false
                    });

                    return { success: true, data: response.data };
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error.message || 'Salle introuvable'
                    });
                    return { success: false, error: error.message };
                }
            },

            /**
             * Créer une nouvelle salle
             */
            createSalle: async (salleData) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await salleService.createSalle(salleData);

                    // Ajouter la nouvelle salle à la liste existante
                    set((state) => ({
                        salles: [response.data, ...state.salles],
                        isLoading: false,
                        successMessage: response.message || 'Salle créée avec succès'
                    }));

                    // Recalculer les statistiques
                    get().calculateStats();

                    return { success: true, data: response.data };
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error.message || 'Erreur lors de la création de la salle'
                    });
                    return { success: false, error: error.message };
                }
            },

            /**
             * Mettre à jour une salle
             */
            updateSalle: async (id, salleData) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await salleService.updateSalle(id, salleData);

                    // Mettre à jour la salle dans la liste
                    set((state) => ({
                        salles: state.salles.map(salle =>
                            salle.id === parseInt(id) ? response.data : salle
                        ),
                        selectedSalle: response.data,
                        isLoading: false,
                        successMessage: response.message || 'Salle modifiée avec succès'
                    }));

                    // Recalculer les statistiques
                    get().calculateStats();

                    return { success: true, data: response.data };
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error.message || 'Erreur lors de la modification de la salle'
                    });
                    return { success: false, error: error.message };
                }
            },

            /**
             * Supprimer une salle
             */
            deleteSalle: async (id) => {
                set({ isLoading: true, error: null });
                try {
                    await salleService.deleteSalle(id);

                    // Retirer la salle de la liste
                    set((state) => ({
                        salles: state.salles.filter(salle => salle.id !== parseInt(id)),
                        selectedSalle: state.selectedSalle?.id === parseInt(id) ? null : state.selectedSalle,
                        isLoading: false,
                        successMessage: 'Salle supprimée avec succès'
                    }));

                    // Recalculer les statistiques
                    get().calculateStats();

                    return { success: true };
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error.message || 'Erreur lors de la suppression de la salle'
                    });
                    return { success: false, error: error.message };
                }
            },

            /**
             * Mettre à jour les filtres
             */
            setFilters: (newFilters) => {
                set((state) => ({
                    filters: { ...state.filters, ...newFilters }
                }));
            },

            /**
             * Réinitialiser les filtres
             */
            resetFilters: () => {
                set({
                    filters: {
                        search: '',
                        typeSalle: '',
                        statut: '',
                        capaciteMin: '',
                        capaciteMax: ''
                    }
                });
            },

            /**
             * Sélectionner une salle
             */
            selectSalle: (salle) => {
                set({ selectedSalle: salle });
            },

            /**
             * Désélectionner la salle
             */
            clearSelectedSalle: () => {
                set({ selectedSalle: null });
            },

            /**
             * Effacer les messages
             */
            clearMessages: () => {
                set({ error: null, successMessage: null });
            },

            /**
             * Réinitialiser le store
             */
            resetStore: () => {
                set({
                    salles: [],
                    selectedSalle: null,
                    isLoading: false,
                    error: null,
                    successMessage: null,
                    filters: {
                        search: '',
                        typeSalle: '',
                        statut: '',
                        capaciteMin: '',
                        capaciteMax: ''
                    },
                    stats: {
                        total: 0,
                        disponibles: 0,
                        occupees: 0,
                        maintenance: 0,
                        capaciteTotale: 0,
                        typesSalle: {}
                    }
                });
            }
        }),
        { name: 'SalleStore' }
    )
);

export default useSalleStore;
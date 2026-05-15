import { create } from "zustand";
import { createAnnonce, deleteAnnonce, getAllAnnonces, getAnnonceDetails, getMyAnnonces, updateAnnonce } from "../../services/annonceServices/annonceService";

export const useAnnonceStore = create((set) => ({
    annonces: [],
    allAnnonces: [],
    loading: false,
    error: null,
    success: false,
    deletingId: null,

    fetchAnnonces: async () => {
        set({ loading: true, error: null });
        try {
            const data = await getMyAnnonces();
            set({ annonces: data, loading: false });
        } catch (error) {
            set({
                loading: false,
                error: error.response?.data?.message || "Erreur chargement"
            });
        }
    },

    fetchAllAnnonces: async () => {
        set({ loading: true, error: null });
        try {
            const data = await getAllAnnonces();
            set({ allAnnonces: data, loading: false });
        } catch (error) {
            set({
                loading: false,
                error: error.response?.data?.message || "Erreur chargement"
            });
        }
    },

    fetchAnnonceDetails: async (id) => {
        set({ loading: true, error: null });
        try {
            const data = await getAnnonceDetails(id);
            set({ annonce: data, loading: false });
        } catch (error) {
            set({
                loading: false,
                error: error.response?.data?.message || "Erreur chargement"
            });
        }
    },

    saveAnnonce: async (formData, id = null) => {
        set({ loading: true, error: null, success: false });
        try {
            if (id) {
                await updateAnnonce(id, formData);
            } else {
                await createAnnonce(formData);
            }
            set({ loading: false, success: true });
            return true;
        } catch (error) {
            set({
                loading: false,
                error: error.response?.data?.message || "Erreur"
            });
            return false;
        }
    },

    removeAnnonce: async (id) => {
        set({ deletingId: id, error: null });
        try {
            await deleteAnnonce(id);
            set((state) => ({
                annonces: state.annonces.filter(a => a.id !== id),
                allAnnonces: state.allAnnonces.filter(a => a.id !== id),
                deletingId: null
            }));
            return true;
        } catch (error) {
            set({
                deletingId: null,
                error: error.response?.data?.message || "Erreur suppression"
            });
            return false;
        }
    },

    reset: () => set({ error: null, success: false })
}));
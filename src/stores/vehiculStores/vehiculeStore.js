import { create } from "zustand";
import {
    createVehicule,
    deleteVehicule,
    getMyVehicules,
    getVehiculeDetails,
    updateVehicule
} from "../../services/vehiculServices/vehiculeService";

export const useVehiculeStore = create((set) => ({
    vehicules: [],
    loading: false,
    error: null,
    success: false,
    deletingId: null,

    fetchVehicules: async () => {
        set({ loading: true, error: null });

        try {
            const data = await getMyVehicules();
            set({ vehicules: data, loading: false });
        } catch (error) {
            set({
                loading: false,
                error: error.response?.data?.message || "Erreur chargement"
            });
        }
    },

    fetchVehiculesDetails: async (id) => {
        set({ loading: true, error: null });

        try {
            const data = await getVehiculeDetails(id);
            set({ vehicule: data, loading: false });
        } catch (error) {
            set({
                loading: false,
                error: error.response?.data?.message || "Erreur chargement"
            });
        }
    },

    saveVehicule: async (formData, id = null) => {
        set({ loading: true, error: null, success: false });

        try {
            if (id) {
                await updateVehicule(id, formData);
            } else {
                await createVehicule(formData);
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

    removeVehicule: async (id) => {
        set({ deletingId: id, error: null });

        try {
            await deleteVehicule(id);

            set((state) => ({
                vehicules: state.vehicules.filter(v => v.id !== id),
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
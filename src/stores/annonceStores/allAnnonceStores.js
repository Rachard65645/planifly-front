import { create } from "zustand"
import { AllAnnonces } from "../../services/annonceServices/getAnnonceService"

export const allAnnonceStore = create((set) => ({
    annonces: [],
    loading: false,
    error: null,

    fetchAllAnnonces: async () => {
        try {
            set({ loading: true, error: null })

            const annonces = await AllAnnonces()

            set({
                annonces,
                loading: false
            })
        } catch (error) {
            set({
                error: error.message,
                loading: false
            })
        }
    }
}))
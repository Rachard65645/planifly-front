import { create } from "zustand"
import { AllVehicules } from "../../services/vehiculServices/allVehiculeService"

export const allVehiculeStore = create((set) => ({
    vehicules: [],
    loading: false,
    error: null,

    fetchAllVehicules: async () => {
        try {
            set({ loading: true, error: null })

            const vehicules = await AllVehicules()

            set({
                vehicules,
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
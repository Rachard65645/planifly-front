import { create } from "zustand"
import { UpdateAnnonceService } from "../../services/annonceServices/updateAnnonceService"



export const updateAnnonceStore = create((set) => ({
    isLoading: false,
    error: null,
    success: false,

    register: async (formData) => {
        set({ isLoading: true, error: null, success: false })

        try {
            const data = await UpdateAnnonceService(formData)

            set({
                isLoading: false,
                success: true,
            })

            return true
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "update failed",
            })

            return false
        }
    },

    reset: () => {
        set({
            isLoading: false,
            error: null,
            success: false,
        })
    },
}))
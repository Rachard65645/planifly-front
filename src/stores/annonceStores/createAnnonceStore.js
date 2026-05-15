import { create } from "zustand"
import { CreateAnnonceService } from "../../services/annonceServices/createAnnonceService"

export const usecreateAnnonceStore = create((set) => ({
    isLoading: false,
    error: null,
    success: false,

    register: async (formData) => {
        set({ isLoading: true, error: null, success: false })

        try {
            const data = await CreateAnnonceService(formData)

            set({
                isLoading: false,
                success: true,
            })

            return true
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "creation failed",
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
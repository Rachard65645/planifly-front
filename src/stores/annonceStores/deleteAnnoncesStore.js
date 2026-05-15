import { create } from "zustand"
import { DeleteAnnonceService } from "../../services/annonceServices/deleteAnnonceService"


export const useDeleteAnnonceStore = create((set) => ({
    isLoading: false,
    error: null,
    success: false,

    register: async (formData) => {
        set({ isLoading: true, error: null, success: false })

        try {
            const data = await DeleteAnnonceService(formData)

            set({
                isLoading: false,
                success: true,
            })

            return true
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "deletion failed",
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
import { create } from "zustand"
import { UpdatePasswordService } from "../../services/authServices/updatePasswordService"


export const useUpdatePasswordStore = create((set) => ({
    isLoading: false,
    error: null,
    success: false,

    updatePassword: async ({ codeVerification, newPassword }) => {
        set({ isLoading: true, error: null, success: false })

        try {
            const data = await UpdatePasswordService({ codeVerification, newPassword })

            set({
                isLoading: false,
                success: true,
            })

            return true
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "Erreur lors de la mise à jour du mot de passe",
            })

            return false
        }
    },

    reset: () => {
        set({ isLoading: false, error: null, success: false })
    },
}))
import { create } from "zustand"
import { VerifyAccountService } from "../../services/authServices/verifyAccountService"

export const useVerifyAccountStore = create((set) => ({
    isLoading: false,
    error: null,
    success: false,

    verify: async (email) => {
        set({ isLoading: true, error: null, success: false })

        try {
            const data = await VerifyAccountService(email)

            localStorage.setItem("verificationEmail", data.email)

            set({
                isLoading: false,
                success: true,
            })

            return true
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "Erreur lors de la vérification",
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
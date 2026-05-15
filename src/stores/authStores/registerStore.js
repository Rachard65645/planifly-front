import { create } from "zustand"
import { RegisterService } from "../../services/authServices/registerService"

export const useRegisterAuthStore = create((set) => ({
    isLoading: false,
    error: null,
    success: false,

    register: async (formData) => {
        set({ isLoading: true, error: null, success: false })

        try {
            const data = await RegisterService(formData)

            const { token, refreshToken } = data

            localStorage.setItem("token", token)
            localStorage.setItem("refreshToken", refreshToken)

            set({
                isLoading: false,
                success: true,
            })

            return true
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || "Registration failed",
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
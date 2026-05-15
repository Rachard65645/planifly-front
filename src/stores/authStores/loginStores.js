import { create } from "zustand"
import { Login } from "../../services/authServices/loginService"

export const useLoginAuthStore = create((set) => ({
    isLoading: false,
    error: null,
    success: false,

    login: async (email, password) => {
        set({ isLoading: true, error: null, success: false })

        try {
            const data = await Login(email, password)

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
                error: error.response?.data?.message || "Login failed",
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
import { create } from "zustand"
import { Me } from "../../services/userServices/meServices"

export const currentUseAuthStore = create((set) => ({
    user: null,
    loading: false,
    error: null,

    fetchMe: async () => {
        try {
            set({ loading: true, error: null })

            const user = await Me()

            set({
                user,
                loading: false
            })
        } catch (error) {
            set({
                error: error.message,
                loading: false
            })
        }
    },

    logout: () => set({ user: null })
}))
import axios from "axios"

export const baseUrl = "http://localhost:3000/api"
export const BaseUrlImage = 'http://localhost:3000/'
const api = axios.create({
    baseURL: baseUrl,
   
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token")

        if (token) {
            config.headers = {
                ...config.headers,
                Authorization: `Bearer ${token}`,
            }
        }

        return config
    },
    (error) => Promise.reject(error)
)

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token")

            if (window.location.pathname !== "/login") {
                window.location.href = "/login"
            }
        }

        return Promise.reject(error)
    }
)

export default api
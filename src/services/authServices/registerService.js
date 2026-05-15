import api from "../../interceptors/api"

export const RegisterService = async (formData) => {
    const response = await api.post("/register", formData)
    return response.data
}
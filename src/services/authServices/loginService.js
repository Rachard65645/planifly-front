import api from "../../interceptors/api"

export const Login = async (email, password) => {
    const response = await api.post("/login", { email, password })
    
    return response.data
}
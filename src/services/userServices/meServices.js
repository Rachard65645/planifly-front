import api from "../../interceptors/api"

export const Me = async () => {
    const response = await api.get("/me")
    return response.data.user
}
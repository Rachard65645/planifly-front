import api from "../../interceptors/api"

export const CreateAnnonceService = async (formData) => {
    const response = await api.post('/annonces/create', formData)
    return response.data
}
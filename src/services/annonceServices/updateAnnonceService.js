import api from "../../interceptors/api"

export const UpdateAnnonceService = async (formData) => {
    const response = await api.patch(`/annonces/update/ ${id}`, formData)
    return response.data
}
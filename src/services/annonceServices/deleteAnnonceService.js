import { id } from "zod/v4/locales"
import api from "../../interceptors/api"

export const DeleteAnnonceService = async (formData) => {
    const response = await api.delete(`/annonces/delete/ ${id}` , formData)
    return response.data
}
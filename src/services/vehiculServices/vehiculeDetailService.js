import api from "../../interceptors/api"

export const VehiculeDetailService = async (id) => {
    const response = await api.get(`/vehicule/details/${id}`)
    return response.data.vehicule
}
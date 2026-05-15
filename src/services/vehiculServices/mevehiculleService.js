import api from "../../interceptors/api"

export const meVehicules = async () => {
    const response = await api.get("/vehicule/me")
    return response.data.vehicules
}
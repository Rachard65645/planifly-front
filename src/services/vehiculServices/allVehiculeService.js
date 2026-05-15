import api from "../../interceptors/api"

export const AllVehicules = async () => {
    const response = await api.get("/vehicules/all")
    return response.data.vehicules
}
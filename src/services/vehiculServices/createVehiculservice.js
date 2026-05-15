import api from "../../interceptors/api"

export const createVehicule = async (formData) => {
    const res = await api.post("/vehicule/create", formData)
    return res.data
}  
import api from "../../interceptors/api"

export const updateVehicule = async (id, formData) => {
    const res = await api.patch(`/vehicule/update/${id}`, formData)
    return res.data
}
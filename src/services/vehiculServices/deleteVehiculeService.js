import api from "../../interceptors/api"

export const deleteVehicule = async (id) => {
    const res = await api.delete(`/vehicule/delete/${id}`)
    return res.data
}
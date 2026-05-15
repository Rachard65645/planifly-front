import api from "../../interceptors/api"

export const createVehicule = async (formData) => {
    const res = await api.post("/vehicule/create", formData)
    return res.data
}

export const updateVehicule = async (id, formData) => {
    const res = await api.patch(`/vehicule/update/${id}`, formData)
    return res.data
}

export const deleteVehicule = async (id) => {
    const res = await api.delete(`/vehicule/delete/${id}`)
    return res.data
}

export const getMyVehicules = async () => {
    const res = await api.get("/vehicule/me")
    return res.data.vehicules
}

export const getVehiculeDetails = async (id) => {
    const res = await api.get(`/vehicule/details/${id}`)
    return res.data.vehicule
}
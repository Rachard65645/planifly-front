import api from "../../interceptors/api"

export const AllAnnonces = async () => {
    const response = await api.get("/annonces/all")
    return response.data.annonces
}
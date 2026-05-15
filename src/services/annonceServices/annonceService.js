import api from "../../interceptors/api";

export const createAnnonce = async (formData) => {
    const res = await api.post("/annonces/create", formData);
    return res.data;
};

export const updateAnnonce = async (id, formData) => {
    const res = await api.patch(`/annonces/update/${id}`, formData);
    return res.data;
};

export const deleteAnnonce = async (id) => {
    const res = await api.delete(`/annonces/delete/${id}`);
    return res.data;
};

export const getMyAnnonces = async () => {
    const res = await api.get("/annonces/me");
    return res.data.annonces;
};

export const getAllAnnonces = async () => {
    const res = await api.get("/annonces/all");
    return res.data.annonces;
};

export const getAnnonceDetails = async (id) => {
    const res = await api.get(`/annonces/details/${id}`);
    return res.data.annonce;
};
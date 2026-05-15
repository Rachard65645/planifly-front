import api from "../../interceptors/api";

const salleService = {

    getAllSalles: async () => {
        try {
            const response = await api.get('/salles/all');
            return {
                success: true,
                data: response.data.data,
                count: response.data.count
            };
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Erreur lors de la récupération des salles'
            };
        }
    },


    getSalleById: async (id) => {
        try {
            const response = await api.get(`/salles/${id}`);
            return {
                success: true,
                data: response.data.data
            };
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Salle introuvable'
            };
        }
    },


    createSalle: async (salleData) => {
        try {
            const response = await api.post('/salles/create', salleData);
            return {
                success: true,
                data: response.data.data,
                message: response.data.message
            };
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Erreur lors de la création de la salle'
            };
        }
    },


    updateSalle: async (id, salleData) => {
        try {
            const response = await api.put(`/salles/update/${id}`, salleData);
            return {
                success: true,
                data: response.data.data,
                message: response.data.message
            };
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Erreur lors de la modification de la salle'
            };
        }
    },


    deleteSalle: async (id) => {
        try {
            const response = await api.delete(`/salles/delete/${id}`);
            return {
                success: true,
                message: response.data.message
            };
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Erreur lors de la suppression de la salle'
            };
        }
    },


    checkDisponibilite: async (id, date, horaire) => {
        try {
            const response = await api.get(`/salles/${id}/disponibilite`, {
                params: { date, horaire }
            });
            return {
                success: true,
                data: response.data.data
            };
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Erreur lors de la vérification'
            };
        }
    }
};

export default salleService;
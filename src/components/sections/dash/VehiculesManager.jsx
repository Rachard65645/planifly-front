import { useEffect, useState } from 'react';
import {
    Plus,
    Edit,
    Trash2,
    Eye,
    Search,
    Calendar,
    Gauge,
    Car
} from 'lucide-react';

import { useVehiculeStore } from '../../../stores/vehiculStores/vehiculeStore';
import { BaseUrlImage } from '../../../interceptors/api';
import VehiculeModal from '../../ux/VehiculeModal';
import VehiculeDetailsModal from '../../ux/VehiculeDetailsModal';
import ConfirmDeleteModal from '../../ux/ConfirmDeleteModal';

const VehiculesManager = () => {

    const {
        vehicules,
        loading,
        error,
        fetchVehicules,
        removeVehicule,
        deletingId
    } = useVehiculeStore();

    const [search, setSearch] = useState('');
    const [selectedVehicule, setSelectedVehicule] = useState(null);

    const [openModal, setOpenModal] = useState(false);
    const [openDetails, setOpenDetails] = useState(false);

    const [openDelete, setOpenDelete] = useState(false);
    const [vehiculeToDelete, setVehiculeToDelete] = useState(null);

    useEffect(() => {
        fetchVehicules();
    }, []);

    const filtered = vehicules.filter(v =>
        v.immatriculation?.toLowerCase().includes(search.toLowerCase()) ||
        v.marque?.toLowerCase().includes(search.toLowerCase()) ||
        v.modele?.toLowerCase().includes(search.toLowerCase())
    );

    const confirmDelete = (vehicule) => {
        setVehiculeToDelete(vehicule);
        setOpenDelete(true);
    };

    const handleDelete = async () => {
        if (!vehiculeToDelete) return;

        const success = await removeVehicule(vehiculeToDelete.id);

        if (success) {
            setOpenDelete(false);
            setVehiculeToDelete(null);
        }
    };

    if (loading && vehicules.length === 0) {
        return (
            <div className="flex justify-center h-96 items-center">
                <div className="animate-spin h-10 w-10 border-b-2 border-primary rounded-full"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Mes véhicules</h1>
                    <p className="text-gray-500 text-sm">
                        Gérez vos véhicules facilement
                    </p>
                </div>

                <button
                    onClick={() => {
                        setSelectedVehicule(null);
                        setOpenModal(true);
                    }}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg"
                >
                    <Plus size={18} />
                    Ajouter
                </button>
            </div>

            {error && (
                <div className="bg-red-100 text-red-600 p-3 rounded">
                    {error}
                </div>
            )}

            <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />

                <input
                    type="text"
                    placeholder="Rechercher..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                />
            </div>

            {filtered.length === 0 ? (
                <div className="text-center py-16">
                    <Car className="mx-auto text-gray-400 mb-3" size={40} />
                    <p className="text-gray-500">Aucun véhicule</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {filtered.map(v => (
                        <div key={v.id} className="bg-white rounded-xl shadow overflow-hidden">

                            <div className="h-44 bg-gray-100">
                                {v.images ? (
                                    <img
                                        src={`${BaseUrlImage}${v.images} `}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full">
                                        <Car size={40} className="text-gray-400" />
                                    </div>
                                )}
                            </div>

                            <div className="p-4 space-y-3">

                                <h3 className="font-bold">
                                    {v.marque} {v.modele}
                                </h3>

                                <p className="text-primary font-semibold">
                                    {v.immatriculation}
                                </p>

                                <div className="flex gap-4 text-sm text-gray-500">
                                    <div className="flex gap-1 items-center">
                                        <Calendar size={14} />
                                        {v.annee}
                                    </div>

                                    <div className="flex gap-1 items-center">
                                        <Gauge size={14} />
                                        {v.kilometrage?.toLocaleString()} km
                                    </div>

                                    <div className="flex gap-1 items-center">
                                        <Gauge size={14} />
                                        {v.prix?.toLocaleString()} FCFA
                                    </div>
                                </div>

                                <div className="flex justify-between pt-3 border-t">

                                    <button
                                        onClick={() => {
                                            setSelectedVehicule(v);
                                            setOpenDetails(true);
                                        }}
                                        className="flex gap-1 items-center text-gray-600 hover:text-primary"
                                    >
                                        <Eye size={16} /> Voir
                                    </button>

                                    <button
                                        onClick={() => {
                                            setSelectedVehicule(v);
                                            setOpenModal(true);
                                        }}
                                        className="flex gap-1 items-center text-gray-600 hover:text-primary"
                                    >
                                        <Edit size={16} /> Modifier
                                    </button>

                                    <button
                                        onClick={() => confirmDelete(v)}
                                        disabled={deletingId === v.id}
                                        className="flex gap-1 items-center text-red-500 disabled:opacity-50"
                                    >
                                        {deletingId === v.id ? (
                                            <div className="h-4 w-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                                        ) : (
                                            <Trash2 size={16} />
                                        )}
                                        Supprimer
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            )}

            <VehiculeModal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                vehicule={selectedVehicule}
            />

            <VehiculeDetailsModal
                isOpen={openDetails}
                onClose={() => setOpenDetails(false)}
                vehicule={selectedVehicule}
            />

            <ConfirmDeleteModal
                isOpen={openDelete}
                onClose={() => setOpenDelete(false)}
                onConfirm={handleDelete}
                loading={deletingId === vehiculeToDelete?.id}
            />

        </div>
    );
};

export default VehiculesManager;

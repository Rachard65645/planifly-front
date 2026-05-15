import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Eye, Search } from 'lucide-react';

import { X } from 'lucide-react';
import { useAnnonceStore } from '../../../stores/annonceStores/annonceStore';
import AnnonceModal from '../../ux/AnnonceModal';
import AnnonceDetailsModal from '../../ux/AnnonceDetailsModal';
import ConfirmDeleteModal from '../../ux/ConfirmDeleteModal';
import { BaseUrlImage } from '../../../interceptors/api';

const AnnonceManager = () => {
    const {
        annonces,
        loading,
        error,
        fetchAnnonces,
        removeAnnonce,
        deletingId
    } = useAnnonceStore();

    const [search, setSearch] = useState('');
    const [selectedAnnonce, setSelectedAnnonce] = useState(null);
    const [openModal, setOpenModal] = useState(false);
    const [openDetails, setOpenDetails] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [annonceToDelete, setAnnonceToDelete] = useState(null);

    useEffect(() => {
        fetchAnnonces();
    }, []);

    const filtered = annonces.filter(a =>
        a.titre?.toLowerCase().includes(search.toLowerCase()) ||
        a.contenu?.toLowerCase().includes(search.toLowerCase())
    );

    const confirmDelete = (annonce) => {
        setAnnonceToDelete(annonce);
        setOpenDelete(true);
    };

    const handleDelete = async (id) => {
        await removeAnnonce(id);
        setOpenDelete(false);
    };

    if (loading && annonces.length === 0) {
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
                    <h1 className="text-2xl font-bold">Mes annonces</h1>
                    <p className="text-gray-500 text-sm">
                        Gérez vos annonces facilement
                    </p>
                </div>

                <button
                    onClick={() => {
                        setSelectedAnnonce(null);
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
                <div className="text-center py-16 text-gray-500">
                    Aucune annonce trouvée
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map(a => (
                        <div key={a.id} className="bg-white rounded-xl shadow overflow-hidden">
                            {a.images ? (
                                <img
                                    src={`${BaseUrlImage}${a.images}`}
                                    className="w-full h-44 object-cover"
                                    alt="Annonce"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-44 bg-gray-100 text-gray-400">
                                    <p>Aucune image</p>
                                </div>
                            )}

                            <div className="p-4 space-y-3">
                                <h3 className="font-bold text-lg">{a.titre}</h3>
                                <p className="text-gray-600 text-sm line-clamp-2">{a.contenu}</p>
                                <p className="text-xs text-gray-400">Publié par: {a.user?.Name || 'Utilisateur'}</p>

                                <div className="flex justify-between pt-3 border-t">
                                    <button
                                        onClick={() => {
                                            setSelectedAnnonce(a);
                                            setOpenDetails(true);
                                        }}
                                        className="flex gap-1 items-center text-gray-600 hover:text-primary"
                                    >
                                        <Eye size={16} /> Voir
                                    </button>

                                    <button
                                        onClick={() => {
                                            setSelectedAnnonce(a);
                                            setOpenModal(true);
                                        }}
                                        className="flex gap-1 items-center text-gray-600 hover:text-primary"
                                    >
                                        <Edit size={16} /> Modifier
                                    </button>

                                    <button
                                        onClick={() => confirmDelete(a)}
                                        disabled={deletingId === a.id}
                                        className="flex gap-1 items-center text-red-500 disabled:opacity-50"
                                    >
                                        {deletingId === a.id ? (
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

            {/* Modales */}
            <AnnonceModal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                annonce={selectedAnnonce}
            />

            <AnnonceDetailsModal
                isOpen={openDetails}
                onClose={() => setOpenDetails(false)}
                annonce={selectedAnnonce}
            />

            <ConfirmDeleteModal
                isOpen={openDelete}
                onClose={() => setOpenDelete(false)}
                onConfirm={() => handleDelete(annonceToDelete.id)}
                loading={deletingId === annonceToDelete?.id}
            />
        </div>
    );
};

export default AnnonceManager;
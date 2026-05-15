import { X, Calendar, Gauge, Car, Hash, Image } from 'lucide-react';
import { BaseUrlImage } from '../../interceptors/api';

const VehiculeDetailsModal = ({ isOpen, onClose, vehicule }) => {
    if (!isOpen || !vehicule) return null;

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                    <h2 className="text-2xl font-heading font-bold text-accent">
                        Détails du véhicule
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="rounded-xl overflow-hidden bg-gray-100">
                        {vehicule.images ? (
                            <img
                                src={`${BaseUrlImage}${vehicule.images}`}
                                alt={`${vehicule.marque} ${vehicule.modele}`}
                                className="w-full h-64 object-cover"
                            />
                        ) : (
                            <div className="w-full h-64 flex items-center justify-center">
                                <Image size={64} className="text-gray-400" />
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-500">Immatriculation</label>
                                <p className="text-lg font-semibold text-accent flex items-center gap-2">
                                    <Hash size={18} />
                                    {vehicule.immatriculation}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">Marque & Modèle</label>
                                <p className="text-lg font-semibold text-accent flex items-center gap-2">
                                    <Car size={18} />
                                    {vehicule.marque} {vehicule.modele}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-500">Année</label>
                                <p className="text-lg font-semibold text-accent flex items-center gap-2">
                                    <Calendar size={18} />
                                    {vehicule.annee}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">Kilométrage</label>
                                <p className="text-lg font-semibold text-accent flex items-center gap-2">
                                   
                                    <Gauge size={18} />
                                    {vehicule.kilometrage.toLocaleString()} km
                                </p>
                            </div>

                              <div>
                                <label className="text-sm text-gray-500">Prix</label>
                                <p className="text-lg font-semibold text-accent flex items-center gap-2">
                                    {vehicule.prix.toLocaleString()} FCFA
                                </p>
                            </div>
                        </div>
                    </div> 

                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Ajouté le</span>
                            <span className="text-accent">{formatDate(vehicule.createdAt)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Dernière modification</span>
                            <span className="text-accent">{formatDate(vehicule.updatedAt)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VehiculeDetailsModal;
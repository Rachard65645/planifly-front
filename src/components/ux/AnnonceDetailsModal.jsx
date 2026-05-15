import { X } from 'lucide-react';
import { BaseUrlImage } from '../../interceptors/api';

const AnnonceDetailsModal = ({ isOpen, onClose, annonce }) => {
    if (!isOpen || !annonce) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-lg animate-fadeIn">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-bold">Détails de l'annonce</h2>
                    <button onClick={onClose}><X /></button>
                </div>

                <div className="p-4 space-y-4">
                    <h3 className="font-bold text-lg">{annonce.titre}</h3>
                    <p>{annonce.contenu}</p>
                    {annonce.images && (
                        <img
                            src={`${BaseUrlImage}${annonce.images}`}
                            alt="Annonce"
                            className="w-full h-64 object-cover rounded"
                        />
                    )}
                    <p className="text-sm text-gray-500">
                        Publié par: {annonce.user?.Name || 'Utilisateur'} | Email: {annonce.user?.email || '-'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AnnonceDetailsModal;
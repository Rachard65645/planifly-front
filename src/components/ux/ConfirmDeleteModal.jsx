import { X, Trash2 } from "lucide-react";

const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm, loading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md space-y-4">

                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-bold text-red-500">
                        Confirmer la suppression
                    </h2>

                    <button onClick={onClose}>
                        <X />
                    </button>
                </div>

                <p className="text-gray-600">
                    Voulez-vous vraiment supprimer ce véhicule ?
                </p>

                <div className="flex justify-end gap-3 pt-4">

                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg border"
                    >
                        Annuler
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                    >
                        {loading ? (
                            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <Trash2 size={16} />
                        )}
                        Supprimer
                    </button>

                </div>
            </div>
        </div>
    );
};

export default ConfirmDeleteModal;
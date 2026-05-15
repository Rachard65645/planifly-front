import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import { useAnnonceStore } from '../../stores/annonceStores/annonceStore';

const AnnonceModal = ({ isOpen, onClose, annonce }) => {
    const { saveAnnonce, loading, error, success, reset, fetchAnnonces } = useAnnonceStore();

    const [formData, setFormData] = useState({
        titre: '',
        contenu: '',
        images: null
    });

    const [previewImage, setPreviewImage] = useState(null);

    const resetForm = () => {
        setFormData({ titre: '', contenu: '', images: null });
        setPreviewImage(null);
    };

    useEffect(() => {
        if (annonce) {
            setFormData({
                titre: annonce.titre || '',
                contenu: annonce.contenu || '',
                images: null
            });
            setPreviewImage(null);
        } else {
            resetForm();
        }
    }, [annonce]);

    useEffect(() => {
        if (success) {
            fetchAnnonces();
            resetForm();
            reset();
            onClose();
        }
    }, [success]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            alert('Fichier invalide');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            alert('Image trop lourde (max 5MB)');
            return;
        }
        setFormData(prev => ({ ...prev, images: file }));
        setPreviewImage(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.titre || !formData.contenu) {
            alert("Tous les champs sont obligatoires");
            return;
        }

        const data = new FormData();
        data.append('titre', formData.titre);
        data.append('contenu', formData.contenu);
        if (formData.images) data.append('images', formData.images);

        await saveAnnonce(data, annonce?.id);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-lg animate-fadeIn">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-bold">{annonce ? 'Modifier annonce' : 'Ajouter annonce'}</h2>
                    <button onClick={onClose}><X /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    {error && <div className="bg-red-100 text-red-600 p-2 rounded">{error}</div>}

                    <input
                        name="titre"
                        value={formData.titre}
                        onChange={handleChange}
                        placeholder="Titre"
                        className="input"
                        required
                    />

                    <textarea
                        name="contenu"
                        value={formData.contenu}
                        onChange={handleChange}
                        placeholder="Contenu"
                        className="input h-24 resize-none"
                        required
                    />

                    <div>
                        <label className="flex items-center gap-2 cursor-pointer bg-gray-100 px-3 py-2 rounded">
                            <Upload size={16} />
                            Choisir image
                            <input
                                type="file"
                                name="images"
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </label>

                        {previewImage && (
                            <img src={previewImage} className="mt-2 w-24 h-24 object-cover rounded" />
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">Annuler</button>

                        <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-white rounded flex items-center gap-2">
                            {loading && (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            )}
                            {annonce ? 'Modifier' : 'Créer'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AnnonceModal;
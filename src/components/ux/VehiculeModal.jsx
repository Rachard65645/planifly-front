import { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import { useVehiculeStore } from '../../stores/vehiculStores/vehiculeStore';

const VehiculeModal = ({ isOpen, onClose, vehicule }) => {
  const { saveVehicule, loading, error, success, reset, fetchVehicules } = useVehiculeStore();

  const [formData, setFormData] = useState({
    immatriculation: '',
    annee: '',
    kilometrage: '',
    marque: '',
    modele: '',
    prix: '',
    images: null
  });

  const [previewImage, setPreviewImage] = useState(null);

  const resetForm = () => {
    setFormData({
      immatriculation: '',
      annee: '',
      kilometrage: '',
      marque: '',
      modele: '',
      prix: '',
      images: null
    });
    setPreviewImage(null);
  };

  useEffect(() => {
    if (vehicule) {
      setFormData({
        immatriculation: vehicule.immatriculation || '',
        annee: vehicule.annee || '',
        kilometrage: vehicule.kilometrage || '',
        marque: vehicule.marque || '',
        modele: vehicule.modele || '',
        prix: vehicule.prix || '',
        images: null
      });
      setPreviewImage(null);
    } else {
      resetForm();
    }
  }, [vehicule]);

  useEffect(() => {
    if (success) {
      fetchVehicules();
      resetForm();
      reset();
      onClose();
    }
  }, [success]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;


    if (name === 'annee' || name === 'kilometrage' || name === 'prix') {
      if (value === '') {
        processedValue = '';
      } else {
        const numValue = parseFloat(value);
        if (!isNaN(numValue)) {

          processedValue = Math.round(numValue).toString();
        }
      }
    }

    setFormData(prev => ({ ...prev, [name]: processedValue }));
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

    const requiredFields = ['immatriculation', 'marque', 'modele', 'prix'];
    for (let field of requiredFields) {
      if (!formData[field]) {
        alert(`Le champ ${field} est obligatoire`);
        return;
      }
    }

    const data = new FormData();
    ['immatriculation', 'marque', 'modele', 'annee', 'kilometrage', 'prix'].forEach(key => {
      if (formData[key] !== null && formData[key] !== '') {
        data.append(key, formData[key]);
      }
    });

    data.append('images', formData.images);

    await saveVehicule(data, vehicule?.id);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-lg animate-fadeIn">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold">{vehicule ? 'Modifier véhicule' : 'Ajouter véhicule'}</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {error && <div className="bg-red-100 text-red-600 p-2 rounded">{error}</div>}

          <input
            name="immatriculation"
            value={formData.immatriculation}
            onChange={handleChange}
            placeholder="Immatriculation"
            className="input"
            required
          />

          <input
            name="marque"
            value={formData.marque}
            onChange={handleChange}
            placeholder="Marque"
            className="input"
            required
          />

          <input
            name="modele"
            value={formData.modele}
            onChange={handleChange}
            placeholder="Modèle"
            className="input"
            required
          />

          <input
            type="number"
            name="annee"
            value={formData.annee}
            onChange={handleChange}
            placeholder="Année"
            className="input"
            step="1"
          />

          <input
            type="number"
            name="kilometrage"
            value={formData.kilometrage}
            onChange={handleChange}
            placeholder="Kilométrage"
            className="input"
            step="1"
          />

          <input
            type="number"
            name="prix"
            value={formData.prix}
            onChange={handleChange}
            placeholder="Prix"
            className="input"
            step="1"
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
              {vehicule ? 'Modifier' : 'Créer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VehiculeModal;
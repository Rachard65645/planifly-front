import React, { useEffect, useState, useMemo, useCallback } from "react";
import { Calendar, Gauge, User, Heart, ArrowRight } from "lucide-react";
import { allVehiculeStore } from "../../stores/vehiculStores/allVehiculeStore";
import { BaseUrlImage } from "../../interceptors/api";
import { useNavigate, Link } from "react-router-dom";

const VehicleSection = () => {
    const navigate = useNavigate();
    const { vehicules, fetchAllVehicules } = allVehiculeStore();
    const [hoveredVehicule, setHoveredVehicule] = useState(null);
    const [imageErrors, setImageErrors] = useState({});
    const [favorites, setFavorites] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            await fetchAllVehicules();
            setIsLoading(false);
        };
        loadData();
    }, []);

    const handleImageError = useCallback((id) => {
        setImageErrors(prev => ({ ...prev, [`vehicule-${id}`]: true }));
    }, []);

    const toggleFavorite = useCallback((e, id) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites(prev =>
            prev.includes(`vehicule-${id}`)
                ? prev.filter(f => f !== `vehicule-${id}`)
                : [...prev, `vehicule-${id}`]
        );
    }, []);

    const formatKilometrage = useCallback((km) => {
        return new Intl.NumberFormat('fr-FR').format(km);
    }, []);

    const handleVehiculeClick = useCallback((id) => {
        navigate(`/vehicule/${id}`);
    }, [navigate]);

    const fallbackVehiculeImage = "https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

    const displayedVehicules = useMemo(() => vehicules?.slice(0, 12) || [], [vehicules]);

    if (isLoading) {
        return (
            <section className="relative py-16 bg-gray-50">
                <div className="flex justify-center items-center min-h-[400px]">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            </section>
        );
    }

    return (
        <section className="relative py-12 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
            <div className="px-[4%] sm:px-[6%] md:px-[8%] relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-3">
                        Nos Véhicules Disponibles
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-accent/70">
                        Découvrez notre sélection de véhicules récents et vérifiés
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                    {displayedVehicules.map((vehicule) => (
                        <div
                            key={vehicule.id}
                            onClick={() => handleVehiculeClick(vehicule.id)}
                            className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                            onMouseEnter={() => setHoveredVehicule(vehicule.id)}
                            onMouseLeave={() => setHoveredVehicule(null)}
                        >


                            <div className="relative overflow-hidden aspect-[4/3]">
                                <img
                                    src={imageErrors[`vehicule-${vehicule.id}`] ? fallbackVehiculeImage : `${BaseUrlImage}${vehicule.images}`}
                                    alt={`${vehicule.marque} ${vehicule.modele}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    onError={() => handleImageError(vehicule.id)}
                                    loading="lazy"
                                />
                            </div>

                            <div className="p-4">
                                <h4 className="font-bold text-accent text-lg mb-2 line-clamp-1">
                                    {vehicule.marque} {vehicule.modele}
                                </h4>

                                <div className="flex flex-wrap items-center gap-2 text-xs text-accent/70 mb-2">
                                    <span className="flex items-center gap-1">
                                        <Calendar size={12} className="text-primary" />
                                        {vehicule.annee}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Gauge size={12} className="text-primary" />
                                        {formatKilometrage(vehicule.kilometrage)} km
                                    </span>
                                    <span className="flex items-center gap-1">
                                        {formatKilometrage(vehicule.prix)} FCFA
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-xs text-accent/40 mt-2">
                                    <span className="truncate">{vehicule.user?.Name || 'Professionnel'}</span>
                                    <span className="font-mono">{vehicule.immatriculation}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center mt-8">
                    <Link
                        to="/vehicules"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full text-sm sm:text-base font-medium hover:bg-primary/90 transition-all shadow-lg"
                    >
                        Voir plus
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default VehicleSection;
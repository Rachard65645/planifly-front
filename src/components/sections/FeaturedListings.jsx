import React, { useEffect, useState, useMemo, useCallback } from "react";
import { Calendar, Gauge, ArrowRight, Clock, User, ChevronRight } from "lucide-react";
import { allAnnonceStore } from "../../stores/annonceStores/allAnnonceStores";
import { allVehiculeStore } from "../../stores/vehiculStores/allVehiculeStore";
import { BaseUrlImage } from "../../interceptors/api";
import { Link, useNavigate } from "react-router-dom";
import AnnonceModal from "../ux/AnnonceModal";

const MarketplaceSection = () => {
    const navigate = useNavigate();
    const { annonces, fetchAllAnnonces } = allAnnonceStore();
    const { vehicules, fetchAllVehicules } = allVehiculeStore();
    const [hoveredVehicule, setHoveredVehicule] = useState(null);
    const [hoveredAnnonce, setHoveredAnnonce] = useState(null);
    const [imageErrors, setImageErrors] = useState({});
    const [favorites, setFavorites] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [openAnnonceModal, setOpenAnnonceModal] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            await Promise.all([fetchAllAnnonces(), fetchAllVehicules()]);
            setIsLoading(false);
        };
        loadData();
    }, []);

    const handleImageError = useCallback((id, type) => {
        setImageErrors(prev => ({ ...prev, [`${type}-${id}`]: true }));
    }, []);

    const toggleFavorite = useCallback((e, id, type) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites(prev =>
            prev.includes(`${type}-${id}`)
                ? prev.filter(f => f !== `${type}-${id}`)
                : [...prev, `${type}-${id}`]
        );
    }, []);

    const formatKilometrage = useCallback((km) => {
        return new Intl.NumberFormat('fr-FR').format(km);
    }, []);

    const formatPrix = useCallback((prix) => {
        return new Intl.NumberFormat('fr-FR').format(prix);
    }, []);

    const handleVehiculeClick = useCallback((id) => {
        navigate(`/vehicule/${id}`);
    }, [navigate]);

    const fallbackVehiculeImage = "https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
    const fallbackAnnonceImage = "https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80";

    const recentVehicules = useMemo(() => vehicules?.slice(0, 4) || [], [vehicules]);
    const recentAnnonces = useMemo(() => annonces?.slice(0, 5) || [], [annonces]);

    if (isLoading) {
        return (
            <section className="relative py-16 bg-gradient-to-b from-gray-50 to-white">
                <div className="px-[4%] sm:px-[6%] md:px-[8%]">
                    <div className="flex justify-center items-center min-h-[400px]">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
            </div>

            <div className="px-[4%] sm:px-[6%] md:px-[8%] relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16">
                    <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 animate-slideDown">
                        Notre Marketplace
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-accent mb-3 sm:mb-4 animate-slideUp px-2">
                        Découvrez nos <span className="text-primary block sm:inline">offres</span>
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-accent/70 animate-fadeIn px-4">
                        Des véhicules d'exception et des annonces sélectionnées pour vous
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 xl:gap-12">
                    {/* Véhicules */}
                    <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                        <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-3 sm:gap-4">
                            <div>
                                <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-accent">
                                    Véhicules
                                </h3>
                            </div>
                            <Link
                                to="/vehicules"
                                className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-primary text-white rounded-full text-sm sm:text-base font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                            >
                                Voir tout
                                <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px] group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                            {recentVehicules.map((vehicule) => (
                                <div
                                    key={vehicule.id}
                                    onClick={() => handleVehiculeClick(vehicule.id)}
                                    className="group relative bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                                    onMouseEnter={() => setHoveredVehicule(vehicule.id)}
                                    onMouseLeave={() => setHoveredVehicule(null)}
                                >
                                    <div className="relative overflow-hidden aspect-[4/3]">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                                        <img
                                            src={imageErrors[`vehicule-${vehicule.id}`] ? fallbackVehiculeImage : `${BaseUrlImage}${vehicule.images}`}
                                            alt={`${vehicule.marque} ${vehicule.modele}`}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            onError={() => handleImageError(vehicule.id, 'vehicule')}
                                            loading="lazy"
                                        />
                                    </div>

                                    <div className="p-3 sm:p-4 lg:p-5">
                                        <h4 className="font-heading font-bold text-accent text-sm sm:text-base lg:text-lg mb-1.5 sm:mb-2 line-clamp-1">
                                            {vehicule.marque} {vehicule.modele}
                                        </h4>

                                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-accent/70 mb-2 sm:mb-3">
                                            <span className="flex items-center gap-1 sm:gap-1.5">
                                                <Calendar size={12} className="sm:w-4 sm:h-4 text-primary" />
                                                {vehicule.annee}
                                            </span>
                                            <span className="flex items-center gap-1 sm:gap-1.5">
                                                <Gauge size={12} className="sm:w-4 sm:h-4 text-primary" />
                                                {formatKilometrage(vehicule.kilometrage)} km
                                            </span>
                                            <span className="flex items-center gap-1 sm:gap-1.5">
                                                {formatPrix(vehicule.prix)} FCFA
                                            </span>
                                        </div>

                                        <div className="hidden sm:flex items-center justify-between mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-100">
                                            <span className="text-xs text-accent/40 font-mono">
                                                {vehicule.immatriculation}
                                            </span>
                                            <span className="flex items-center gap-1 text-xs text-accent/40">
                                                <User size={10} className="sm:w-3 sm:h-3" />
                                                <span className="truncate max-w-[100px]">
                                                    {vehicule.user?.Name || 'Professionnel'}
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 sm:space-y-6">
                        <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-3">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-heading font-bold text-accent">Annonces récentes</h3>
                                <p className="text-xs sm:text-sm text-accent/60 mt-0.5">Les dernières actualités</p>
                            </div>
                            <Link to="/annonces" className="group flex items-center gap-1 text-primary text-sm sm:text-base font-medium hover:gap-2 transition-all">
                                Voir tout
                                <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px] group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="space-y-3 sm:space-y-4">
                            {recentAnnonces.map((annonce) => (
                                <Link
                                    key={annonce.id}
                                    to={`/annonce/${annonce.id}`}
                                    className="group relative bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 block"
                                    onMouseEnter={() => setHoveredAnnonce(annonce.id)}
                                    onMouseLeave={() => setHoveredAnnonce(null)}
                                >
                                    <div className="flex p-2 sm:p-3 gap-2 sm:gap-4">
                                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-lg sm:rounded-xl overflow-hidden flex-shrink-0">
                                            <img
                                                src={imageErrors[`annonce-${annonce.id}`] ? fallbackAnnonceImage : `${BaseUrlImage}${annonce.images}`}
                                                alt={annonce.titre}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                onError={() => handleImageError(annonce.id, 'annonce')}
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-heading font-semibold text-accent text-xs sm:text-sm lg:text-base line-clamp-1 group-hover:text-primary transition-colors">
                                                {annonce.titre}
                                            </h4>
                                            <p className="text-[10px] sm:text-xs text-accent/60 line-clamp-2 mt-0.5 sm:mt-1">{annonce.contenu}</p>

                                            <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-1 xs:gap-2 mt-1 sm:mt-2">
                                                <span className="flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-xs text-accent/40">
                                                    <User size={8} className="sm:w-3 sm:h-3" />
                                                    <span className="truncate max-w-[60px] sm:max-w-[80px]">
                                                        {annonce.user?.Name || 'Annonceur'}
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="mt-4 sm:mt-6 lg:mt-8 p-4 sm:p-6 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl sm:rounded-2xl lg:rounded-3xl">
                            <button
                                onClick={() => setOpenAnnonceModal(true)}
                                className="w-full px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                            >
                                Publier une annonce
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <AnnonceModal
                isOpen={openAnnonceModal}
                onClose={() => setOpenAnnonceModal(false)}
                annonce={null}
            />
        </section>
    );
};

export default MarketplaceSection;
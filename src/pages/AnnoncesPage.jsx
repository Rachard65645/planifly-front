import React, { useEffect, useState, useMemo, useCallback } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { allAnnonceStore } from "../stores/annonceStores/allAnnonceStores";
import { BaseUrlImage } from "../interceptors/api";

const AnnoncesPage = () => {
    const { annonces, fetchAllAnnonces } = allAnnonceStore();
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [imageErrors, setImageErrors] = useState({});

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            await fetchAllAnnonces();
            setIsLoading(false);
        };
        loadData();
    }, []);

    const handleImageError = useCallback((id) => {
        setImageErrors(prev => ({ ...prev, [id]: true }));
    }, []);

    const filteredAnnonces = useMemo(() => {
        return annonces?.filter(a =>
            a.titre.toLowerCase().includes(search.toLowerCase())
        ) || [];
    }, [annonces, search]);

    const fallbackImage = "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=400&q=80";

    return (
        <div className="bg-gray-50 min-h-screen">

            <section className="relative h-[240px] sm:h-[280px] md:h-[320px] flex items-center justify-center">

                <img
                    src="/vehicules/six.jpg"
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="hero"
                />

                <div className="absolute inset-0 bg-black/60"></div>

                <div className="relative z-10 text-center text-white px-4 pt-16 md:pt-20">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
                        Toutes les annonces
                    </h1>
                    <p className="text-sm sm:text-base opacity-90">
                        Découvrez les dernières publications
                    </p>
                </div>
            </section>

            <div className="px-[6%] -mt-8 mb-8 relative z-20">
                <div className="bg-white rounded-2xl shadow-xl flex items-center p-3">
                    <Search className="text-gray-400 ml-2" size={18} />
                    <input
                        type="text"
                        placeholder="Rechercher une annonce..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full px-3 py-2 outline-none text-sm"
                    />
                </div>
            </div>

            <section className="px-[6%] pb-12">

                {isLoading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin h-10 w-10 border-b-2 border-primary rounded-full"></div>
                    </div>
                ) : filteredAnnonces.length === 0 ? (
                    <p className="text-center text-gray-500 py-20">
                        Aucune annonce trouvée
                    </p>
                ) : (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                        {filteredAnnonces.map((annonce) => (
                            <Link
                                key={annonce.id}
                                to={`/annonce/${annonce.id}`}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-2"
                            >
                                {/* IMAGE */}
                                <div className="h-[180px] overflow-hidden">
                                    <img
                                        src={
                                            imageErrors[annonce.id]
                                                ? fallbackImage
                                                : `${BaseUrlImage}${annonce.images}`
                                        }
                                        onError={() => handleImageError(annonce.id)}
                                        className="w-full h-full object-cover hover:scale-110 transition duration-500"
                                        alt={annonce.titre}
                                    />
                                </div>

                                <div className="p-4">
                                    <h3 className="font-semibold text-sm line-clamp-1">
                                        {annonce.titre}
                                    </h3>

                                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                                        {annonce.contenu}
                                    </p>

                                    <div className="mt-3 text-[11px] text-gray-400 flex justify-between">
                                        <span className="truncate">
                                            {annonce.user?.Name || "Annonceur"}
                                        </span>

                                        <span className="truncate">
                                            {annonce.user?.telephone || "Non renseigné"}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}

                    </div>
                )}
            </section>
        </div>
    );
};

export default AnnoncesPage;
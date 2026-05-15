import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import {
    Calendar,
    Gauge,
    User,
    Phone,
    Mail,
    MessageCircle
} from "lucide-react";

import { BaseUrlImage } from "../interceptors/api";
import { useVehiculeStore } from "../stores/vehiculStores/vehiculeStore";

const VehiculeDetailPage = () => {

    const { id } = useParams();

    const {
        vehicule,
        loading,
        fetchVehiculesDetails
    } = useVehiculeStore();

    useEffect(() => {
        if (id) {
            fetchVehiculesDetails(id);
        }
    }, [id]);

    const getWhatsAppLink = () => {
        if (!vehicule?.user?.telephone) return "#";

        const phone = vehicule.user.telephone.replace(/\D/g, "");

        const message = encodeURIComponent(
            `Bonjour, je suis intéressé par votre véhicule ${vehicule.marque} ${vehicule.modele}.`
        );

        return `https://wa.me/${phone}?text=${message}`;
    };

    if (loading || !vehicule) {
        return (
            <div className="flex justify-center items-center h-screen text-white">
                Chargement...
            </div>
        );
    }

    return (
        <section className="relative min-h-screen w-full overflow-hidden pt-32">

            <img
                src={`${BaseUrlImage}${vehicule.images}`}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/70" />

            <div className="relative z-10 px-[8%]">

                <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">

                    <div className="text-white space-y-6">

                        <h1 className="text-5xl font-bold">
                            {vehicule.marque} {vehicule.modele}
                        </h1>

                        <p className="text-white/70">
                            {vehicule.immatriculation}
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                            <Info icon={<Calendar />} value={vehicule.annee} />

                            <Info icon={<Gauge />} value={`${vehicule.kilometrage} km`} />

                            <Info icon={<User />} value={vehicule.user?.Name || "-"} />

                        </div>

                        <p className="text-white/80 text-xl font-semibold">
                            PRIX - {vehicule.prix} FCFA
                        </p>

                        <div className="bg-white/10 p-4 rounded-xl space-y-2">
                            <h3 className="font-semibold">Contact</h3>

                            <p className="flex gap-2 items-center">
                                <Phone size={16} />
                                {vehicule.user?.telephone || "-"}
                            </p>

                            <p className="flex gap-2 items-center">
                                <Mail size={16} />
                                {vehicule.user?.email || "-"}
                            </p>

                            <a
                                href={getWhatsAppLink()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 mt-4 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition"
                            >
                                <MessageCircle size={18} />
                                Contacter via WhatsApp
                            </a>
                        </div>

                    </div>

                    <div className="flex justify-center">
                        <img
                            src={`${BaseUrlImage}${vehicule.images}`}
                            alt=""
                            className="w-[450px] h-[300px] object-cover rounded-xl shadow-xl"
                        />
                    </div>

                </div>

            </div>

        </section>
    );
};

const Info = ({ icon, value }) => (
    <div className="flex items-center gap-2 text-white">
        {icon}
        <span>{value}</span>
    </div>
);

export default VehiculeDetailPage;
import { useEffect, useState } from 'react';
import { Car, Eye, Calendar, Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BaseUrlImage } from '../../../interceptors/api';
import { useVehiculeStore } from '../../../stores/vehiculStores/vehiculeStore';

const DashboardHome = () => {

    const { vehicules, loading, fetchVehicules } = useVehiculeStore();

    const [stats, setStats] = useState({
        total: 0,
        views: 0,
        recent: 0
    });

    useEffect(() => {
        fetchVehicules();
    }, []);

    useEffect(() => {

        if (!vehicules || vehicules.length === 0) {
            setStats({ total: 0, views: 0, recent: 0 });
            return;
        }

        const now = new Date();

        const recentVehicules = vehicules.filter(v => {
            if (!v.createdAt) return false;
            const d = new Date(v.createdAt);
            return d.getMonth() === now.getMonth() &&
                d.getFullYear() === now.getFullYear();
        });

        setStats({
            total: vehicules.length,
            views: vehicules.reduce((sum, v) => sum + (v.views || 0), 0),
            recent: recentVehicules.length
        });

    }, [vehicules]);

    const recentVehicules = vehicules?.slice(0, 5) || [];

    if (loading && vehicules.length === 0) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin h-10 w-10 border-b-2 border-primary rounded-full"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">

            <div className="bg-primary rounded-2xl p-8 text-white">
                <h1 className="text-3xl font-bold mb-2">
                    Bienvenue
                </h1>
                <p className="text-white/90 mb-6">
                    Gérez vos véhicules facilement
                </p>

                <Link
                    to="/dashboard/vehicules"
                    className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-lg hover:bg-white/90"
                >
                    <Plus size={18} />
                    Ajouter
                    <ArrowRight size={16} />
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

                <StatCard
                    title="Total véhicules"
                    value={stats.total}
                    icon={Car}
                    color="primary"
                />

                <StatCard
                    title="Vues totales"
                    value={stats.views}
                    icon={Eye}
                    color="accent"
                />

                <StatCard
                    title="Ajouts ce mois"
                    value={stats.recent}
                    icon={Calendar}
                    color="green"
                />

            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="p-6 border-b flex justify-between">
                    <h2 className="text-xl font-bold">Véhicules récents</h2>

                    <Link
                        to="/dashboard/vehicules"
                        className="text-primary text-sm flex items-center gap-1"
                    >
                        Voir tous
                        <ArrowRight size={14} />
                    </Link>
                </div>

                {recentVehicules.length === 0 ? (
                    <div className="p-12 text-center">
                        <Car className="mx-auto text-gray-400 mb-3" size={48} />
                        <p className="text-gray-500">Aucun véhicule</p>
                    </div>
                ) : (
                    <div className="divide-y">

                        {recentVehicules.map(v => (
                            <div key={v.id} className="p-4 flex justify-between items-center hover:bg-gray-50">

                                <div className="flex items-center gap-4">

                                    <div className="w-12 h-12 rounded bg-gray-100 overflow-hidden">
                                        {v.images ? (
                                            <img
                                                src={`${BaseUrlImage}${v.images}`}
                                                alt="vehicule"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <Car className="m-auto text-gray-400" />
                                        )}
                                    </div>

                                    <div>
                                        <p className="font-medium">
                                            {v.marque} {v.modele}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {v.immatriculation} • {v.annee} • {v.kilometrage?.toLocaleString()} km
                                        </p>
                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>

        </div>
    );
};

const StatCard = ({ title, value, icon: Icon, color }) => {

    const styles = {
        primary: "bg-blue-100 text-blue-600",
        accent: "bg-purple-100 text-purple-600",
        green: "bg-green-100 text-green-600"
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow">

            <div className="flex justify-between items-center">

                <div>
                    <p className="text-gray-500 text-sm">{title}</p>
                    <p className="text-2xl font-bold mt-2">{value}</p>
                </div>

                <div className={`p-3 rounded-full ${styles[color]}`}>
                    <Icon size={22} />
                </div>

            </div>

        </div>
    );
};

export default DashboardHome;
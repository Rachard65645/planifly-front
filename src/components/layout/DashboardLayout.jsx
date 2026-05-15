import { useState, useEffect } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import {
    Car,
    Megaphone,
    LayoutDashboard,
    LogOut,
    Menu,
    Bell
} from 'lucide-react';
import { currentUseAuthStore } from "../../stores/userStores/currentUserStores";

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const user = currentUseAuthStore((state) => state.user);
    const logout = currentUseAuthStore((state) => state.logout);
    const fetchMe = currentUseAuthStore((state) => state.fetchMe);

    const userData = user;

    useEffect(() => {
        fetchMe();
    }, [fetchMe]);

    const navigation = [
        { name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Mes véhicules', href: '/dashboard/vehicules', icon: Car },
        { name: 'Mes annonces', href: '/dashboard/annonces', icon: Megaphone },
    ];

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");

        if (logout) logout();

        navigate("/", { replace: true });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside className={`
        fixed top-0 left-0 z-30 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-gray-200">
                        <Link to="/" className="block">
                            <img
                                src="/auto-logo.png"
                                alt="AutoSphere"
                                className="h-12 w-auto"
                            />
                        </Link>
                    </div>

                    <nav className="flex-1 p-4 space-y-2">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                    ${isActive(item.href)
                                            ? 'bg-primary text-white shadow-md'
                                            : 'text-gray-600 hover:bg-gray-100'
                                        }
                  `}
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    <Icon size={20} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-gray-200">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                                <span className="text-sm font-bold">
                                    {userData?.Name?.[0] || "U"}
                                </span>
                            </div>
                            <div>
                                <p className="font-medium text-gray-800">{userData?.Name || "Utilisateur"}</p>
                                <p className="text-xs text-gray-500">{userData?.email || "email@example.com"}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <LogOut size={18} />
                            <span>Déconnexion</span>
                        </button>
                    </div>
                </div>
            </aside>

            <main className="lg:ml-72 min-h-screen">
                <header className="bg-white shadow-sm sticky top-0 z-10">
                    <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="flex items-center gap-4 ml-auto">
                            <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                                <Bell size={20} />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
                            </button>
                        </div>
                    </div>
                </header>

                <div className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
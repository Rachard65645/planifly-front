import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, ChevronDown, LogOut, LayoutDashboard } from "lucide-react";
import { currentUseAuthStore } from "../../stores/userStores/currentUserStores";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const location = useLocation();

    const user = currentUseAuthStore((state) => state.user);
    const logout = currentUseAuthStore((state) => state.logout);
    const fetchMe = currentUseAuthStore((state) => state.fetchMe);

    const userData = user;

    useEffect(() => {
        fetchMe();
    }, [fetchMe]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setIsProfileOpen(false);
    }, [location.pathname]);

    const navItems = [
        { name: "Accueil", path: "/" },
        { name: "Véhicules", path: "/vehicules" },
        { name: "Annonces", path: "/annonces" },
    ];


    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken")

        if (logout) logout();

        navigate("/", { replace: true });
    };

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-[8%] ${isScrolled
                ? "bg-white/95 backdrop-blur-xl shadow-bold py-2 md:py-3"
                : "bg-transparent py-3 md:py-6"
                }`}
        >
            <div className="flex items-center justify-between">
                <Link to="/">
                    <img
                        src="/auto-logo.png"
                        alt="AutoSphere"
                        className="h-12 md:h-16 lg:h-20 w-auto"
                    />
                </Link>

                <nav className="hidden md:flex items-center space-x-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`px-4 lg:px-6 py-2 lg:py-3 rounded-2xl lg:rounded-3xl font-medium transition-all text-sm lg:text-base ${isActive
                                    ? "text-primary bg-primary/10"
                                    : isScrolled
                                        ? "text-dark hover:text-primary hover:bg-primary/5"
                                        : "text-white hover:text-primary hover:bg-white/10"
                                    }`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="hidden md:block relative">
                    {userData ? (
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-1.5 lg:py-2 bg-primary text-white rounded-2xl lg:rounded-3xl font-medium hover:shadow-bold transition-all text-sm lg:text-base"
                        >
                            <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-white/20 flex items-center justify-center">
                                <span className="text-xs lg:text-sm font-bold">
                                    {userData?.Name?.[0] || "U"}
                                </span>
                            </div>

                            <span className="max-w-[80px] lg:max-w-[100px] truncate">
                                {userData?.Name || "User"}
                            </span>

                            <ChevronDown
                                className={`w-3 h-3 lg:w-4 lg:h-4 transition-transform ${isProfileOpen ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            className="flex items-center space-x-2 lg:space-x-3 px-4 lg:px-6 py-2 lg:py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl lg:rounded-3xl font-medium hover:shadow-bold text-sm lg:text-base"
                        >
                            <User className="w-4 h-4 lg:w-5 lg:h-5" />
                            <span>Connexion</span>
                        </Link>
                    )}

                    {userData && isProfileOpen && (
                        <div className="absolute right-0 mt-3 w-40 lg:w-48 bg-white rounded-2xl lg:rounded-3xl shadow-bold border border-gray/20 py-2">
                            <Link
                                to="/userprofil"
                                className="flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-2 lg:py-3 hover:bg-primary/5 text-sm lg:text-base"
                                onClick={() => setIsProfileOpen(false)}
                            >
                                <User className="w-4 h-4 lg:w-5 lg:h-5" />
                                <span>Profil</span>
                            </Link>

                            <Link
                                to="/dashboard"
                                className="flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-2 lg:py-3 hover:bg-primary/5 text-sm lg:text-base"
                                onClick={() => setIsProfileOpen(false)}
                            >
                                <LayoutDashboard className="w-4 h-4 lg:w-5 lg:h-5" />
                                <span>Dashboard</span>
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-2 lg:py-3 text-secondary hover:bg-secondary/10 text-sm lg:text-base"
                            >
                                <LogOut className="w-4 h-4 lg:w-5 lg:h-5" />
                                <span>Déconnexion</span>
                            </button>
                        </div>
                    )}
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center"
                >
                    {isOpen ? (
                        <X className="w-5 h-5 text-white" />
                    ) : (
                        <Menu className="w-5 h-5 text-white" />
                    )}
                </button>
            </div>

            {isOpen && (
                <div className="md:hidden fixed left-[8%] right-[8%] top-16 bg-white rounded-2xl shadow-bold p-4">
                    {userData && (
                        <div className="mb-3 p-3 bg-primary/5 rounded-xl">
                            <p className="font-semibold text-sm">{userData.Name}</p>
                            <p className="text-xs text-accent/60">{userData.email}</p>
                        </div>
                    )}

                    <nav className="flex flex-col space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="px-3 py-2.5 rounded-xl hover:bg-primary/5 text-sm"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {userData && (
                            <>
                                <Link
                                    to="/profile"
                                    className="px-3 py-2.5 rounded-xl hover:bg-primary/5 text-sm flex items-center space-x-2"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <User className="w-4 h-4" />
                                    <span>Profil</span>
                                </Link>

                                <Link
                                    to="/dashboard"
                                    className="px-3 py-2.5 rounded-xl hover:bg-primary/5 text-sm flex items-center space-x-2"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>Dashboard</span>
                                </Link>
                            </>
                        )}

                        {!userData && (
                            <Link
                                to="/login"
                                className="mt-3 px-3 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl text-center text-sm"
                                onClick={() => setIsOpen(false)}
                            >
                                Connexion
                            </Link>
                        )}

                        {userData && (
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-2 lg:py-3 text-secondary hover:bg-secondary/10 text-sm lg:text-base"
                            >
                                <LogOut className="w-4 h-4 lg:w-5 lg:h-5" />
                                <span>Déconnexion</span>
                            </button>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  CurrencyDollarIcon,
  CurrencyEuroIcon,
  ChartBarIcon,
  UserIcon,
  ArrowLeftOnRectangleIcon,
  XMarkIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { logout } from "../services/authService";
import { toast } from "react-toastify";
import { getTokenData } from "../routes/authUtils"; // Importez la fonction pour récupérer les données du token

const navItems = (isClient) => [
  { to: "/", name: "Accueil", icon: HomeIcon, exact: true },
  { to: "/transactions", name: "Transactions", icon: CurrencyDollarIcon },
  { to: "/devises", name: "Devises", icon: CurrencyEuroIcon },
  { to: "/taux", name: "Taux", icon: ChartBarIcon },
  // On ne montre le lien Utilisateurs que si l'utilisateur n'est pas un Client
  ...(!isClient
    ? [{ to: "/utilisateurs", name: "Utilisateurs", icon: UserIcon }]
    : []),
];

export default function Sidebar({ isSidebarOpen, toggleSidebar }) {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Récupérer le rôle de l'utilisateur au montage du composant
    const tokenData = getTokenData();
    setIsClient(tokenData?.role?.toLowerCase() === "client");

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Vérification initiale

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Déconnexion réussie");
      navigate("/login");
    } catch (error) {
      toast.error("Erreur lors de la déconnexion");
    }
  };

  return (
    <>
      {/* Bouton de menu - toujours visible */}
      <button
        onClick={() => toggleSidebar(!isSidebarOpen)}
        className="fixed z-30 top-4 left-4 p-2 rounded-md bg-gray-800 text-white shadow-lg"
        aria-label="Toggle sidebar"
      >
        {isSidebarOpen ? (
          <XMarkIcon className="h-6 w-6" />
        ) : (
          <Bars3Icon className="h-6 w-6" />
        )}
      </button>

      {/* Overlay pour mobile */}
      {isMobile && isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => toggleSidebar(false)}
        />
      )}

      {/* Sidebar - cachée par défaut */}
      <aside
        className={`fixed z-20 w-64 h-full bg-gray-800 text-white flex flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "left-0" : "-left-64"
        }`}
      >
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center">
            <span className="mr-2">💹</span>
            <span>Tableau De Bord</span>
          </h2>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems(isClient).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              onClick={() => isMobile && toggleSidebar(false)}
              className={({ isActive }) =>
                `flex items-center p-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-700 text-gray-300"
                }`
              }
            >
              <item.icon className="h-5 w-5 mr-3" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="flex items-center w-full p-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
          >
            <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
            <span>Déconnexion</span>
          </button>
        </div>

        <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
          Version 1.0.0
        </div>
      </aside>
    </>
  );
}
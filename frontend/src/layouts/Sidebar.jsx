// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   HomeIcon,
//   CurrencyDollarIcon,
//   CurrencyEuroIcon,
//   ChartBarIcon,
//   UserIcon,
// } from "@heroicons/react/24/outline";

// export default function Sidebar() {
//   const location = useLocation();

//   const navItems = [
//     { to: "/", name: "Accueil", icon: HomeIcon },
//     { to: "/transactions", name: "Transactions", icon: CurrencyDollarIcon },
//     { to: "/devises", name: "Devises", icon: CurrencyEuroIcon },
//     { to: "/taux", name: "Taux", icon: ChartBarIcon },
//     { to: "/utilisateurs", name: "Utilisateurs", icon: UserIcon },
//   ];

//   // Fonction pour vérifier si le chemin est actif
//   const isActive = (path) => {
//     // Cas spécial pour la page d'accueil
//     if (path === "/") {
//       return location.pathname === "/";
//     }
//     // Pour les autres pages, vérifie si le chemin commence par le path
//     return location.pathname.startsWith(path);
//   };

//   return (
//     <aside className="w-64 h-screen bg-gray-800 text-white flex flex-col fixed left-0 top-0 z-10">
//       <div className="p-4 border-b border-gray-700">
//         <h2 className="text-xl font-bold flex items-center">
//           <span className="mr-2">💹</span>
//           <span>Tableau De Bord</span>
//         </h2>
//       </div>
//       <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
//         {navItems.map((item) => {
//           const active = isActive(item.to);
//           return (
//             <Link
//               key={item.to}
//               to={item.to}
//               className={`flex items-center p-3 rounded-lg transition-colors ${
//                 active
//                   ? "bg-blue-600 text-white"
//                   : "hover:bg-gray-700 text-gray-300"
//               }`}
//               aria-current={active ? "page" : undefined}
//             >
//               <item.icon className="h-5 w-5 mr-3" />
//               <span>{item.name}</span>
//             </Link>
//           );
//         })}
//       </nav>
//       <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
//         Version 1.0.0
//       </div>
//     </aside>
//   );
// }

// Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { 
  HomeIcon, 
  CurrencyDollarIcon,
  CurrencyEuroIcon,
  ChartBarIcon,
  UserIcon
} from "@heroicons/react/24/outline";

const navItems = [
  { to: "/", name: "Accueil", icon: HomeIcon, exact: true },
  { to: "/transactions", name: "Transactions", icon: CurrencyDollarIcon },
  { to: "/devises", name: "Devises", icon: CurrencyEuroIcon },
  { to: "/taux", name: "Taux", icon: ChartBarIcon },
  { to: "/utilisateurs", name: "Utilisateurs", icon: UserIcon },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-full bg-gray-800 text-white flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-xl font-bold flex items-center">
          <span className="mr-2">💹</span>
          <span>Tableau De Bord</span>
        </h2>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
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
      <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
        Version 1.0.0
      </div>
    </aside>
  );
}

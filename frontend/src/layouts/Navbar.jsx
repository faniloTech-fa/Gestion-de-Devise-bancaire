// import React, { useState, useEffect } from "react";
// import { UserCircleIcon, Bars3Icon } from "@heroicons/react/24/outline";
// import { getTokenData } from "../routes/authUtils";
// import axios from "../services/axiosConfig";

// export default function Navbar({ toggleSidebar }) {
//   const [userInfo, setUserInfo] = useState({
//     nom: "Chargement...",
//     role: "Chargement..."
//   });
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     window.addEventListener("resize", handleResize);
//     handleResize(); // Vérification initiale

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const tokenData = getTokenData();
//         if (tokenData && tokenData.id) {
//           setUserInfo({
//             nom: tokenData.nom || "Utilisateur",
//             role: tokenData.role || "Rôle inconnu"
//           });
//         }
//       } catch (error) {
//         console.error("Erreur de récupération des données utilisateur:", error);
//         setUserInfo({
//           nom: "Erreur de chargement",
//           role: "Rôle inconnu"
//         });
//       }
//     };

//     fetchUserData();
//   }, []);

//   return (
//     <header className="bg-white shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Bouton de menu pour mobile */}
//           {isMobile && (
//             <button
//               onClick={toggleSidebar}
//               className="mr-4 p-2 rounded-md text-gray-500 hover:text-gray-600 focus:outline-none"
//               aria-label="Ouvrir le menu"
//             >
//               <Bars3Icon className="h-6 w-6" />
//             </button>
//           )}

//           <h1 className="text-lg font-bold text-gray-900 flex-1 truncate">
//             SYSTÈME DE GESTION DE DEVISE ET DE COURS DE CHANGE D'UNE BANQUE
//           </h1>

//           <div className="flex items-center space-x-4">
//             <div className="flex items-center">
//               <UserCircleIcon className="h-8 w-8 text-gray-400" />
//               <div className="ml-2 text-left">
//                 <p className="text-sm font-medium text-gray-700 truncate max-w-[120px]">
//                   {userInfo.nom}
//                 </p>
//                 <p className="text-xs text-gray-500 capitalize">
//                   {userInfo.role.toLowerCase()}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
import React, { useState, useEffect } from "react";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { getTokenData } from "../routes/authUtils";
import axios from "../services/axiosConfig"; // Importez axios pour faire des requêtes

export default function Navbar({ toggleSidebar }) {
  const [userInfo, setUserInfo] = useState({
    nomComplet: "Chargement...",
    role: "Chargement...",
  });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const tokenData = getTokenData();
        if (tokenData && tokenData.id) {
          // Solution 1: Vérifiez d'abord le token
          console.log("Données du token:", tokenData);

          // Si le token ne contient pas le nom, faites une requête API
          if (!tokenData.nom) {
            const response = await axios.get(`/utilisateur/${tokenData.id}`);
            const userData = response.data;

            setUserInfo({
              nomComplet: userData.nom || "Utilisateur",
              role: tokenData.role || userData.role || "Rôle inconnu",
            });
          } else {
            setUserInfo({
              nomComplet: tokenData.nom || "Utilisateur",
              role: tokenData.role || "Rôle inconnu",
            });
          }
        }
      } catch (error) {
        console.error("Erreur de récupération des données utilisateur:", error);
        setUserInfo({
          nomComplet: "Erreur de chargement",
          role: "Rôle inconnu",
        });
      }
    };

    fetchUserData();
  }, []);

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {isMobile && (
            <button
              onClick={toggleSidebar}
              className="mr-4 p-2 rounded-md text-gray-500 hover:text-gray-600 focus:outline-none"
              aria-label="Ouvrir le menu"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          )}

          <h1 className="text-lg font-bold text-gray-900 flex-1 truncate">
            SYSTÈME DE GESTION DE DEVISE ET DE COURS DE CHANGE D'UNE BANQUE
          </h1>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700">
                {userInfo.nomComplet}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {userInfo.role.toLowerCase()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
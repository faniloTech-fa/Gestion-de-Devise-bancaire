import React from "react";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Bienvenue sur votre tableau de bord
      </h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Aperçu rapide
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <h3 className="font-medium text-blue-800">Transactions récentes</h3>
            <p className="mt-2 text-sm text-blue-600">Accéder à l'historique</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <h3 className="font-medium text-green-800">Gestion des devises</h3>
            <p className="mt-2 text-sm text-green-600">
              Mettre à jour les taux
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
            <h3 className="font-medium text-purple-800">Utilisateurs</h3>
            <p className="mt-2 text-sm text-purple-600">Gérer les accès</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Statistiques
        </h2>
        <div className="h-64 bg-gray-50 rounded flex items-center justify-center text-gray-400">
          [Espace réservé pour les graphiques statistiques]
        </div>
      </div>
    </div>
  );
}

// import React from "react";
// import DebugWrapper from "../components/DebugWrapper";

// export default function HomePage() {
//   return (
//     <DebugWrapper name="HomePage" color="green">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-6">
//           Bienvenue sur votre tableau de bord
//         </h1>

//         {/* ... reste du contenu inchangé ... */}
//       </div>
//     </DebugWrapper>
//   );
// }
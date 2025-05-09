import React from "react";

export default function TauxCard({ taux }) {
  return (
    <div className="bg-white rounded-2xl shadow p-4 mb-4 hover:shadow-lg transition duration-300">
      <h3 className="text-lg font-semibold text-indigo-600 mb-1">
        Taux du {new Date(taux.date).toLocaleDateString()}
      </h3>
      <p className="text-sm text-gray-700">
        Devise : {taux.devise.nom} ({taux.devise.code})
      </p>
      <p className="text-sm text-gray-700">Valeur : {taux.valeur}</p>
    </div>
  );
}

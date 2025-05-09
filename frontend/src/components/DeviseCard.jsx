import React from "react";

export default function DeviseCard({ devise }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 mb-4 hover:shadow-lg transition duration-300">
      <h2 className="text-xl font-semibold text-blue-600">
        {devise.nom} ({devise.code})
      </h2>
      <p className="text-sm text-gray-500 mt-1">Symbole : {devise.symbole}</p>
      <p className="text-sm text-gray-500">Pays : {devise.pays}</p>
      <p className="text-sm text-gray-500">Taux actuel : {devise.taux}</p>
    </div>
  );
}

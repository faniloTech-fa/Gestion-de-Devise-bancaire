import React from "react";

export default function TransactionCard({ transaction }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 mb-4 hover:shadow-lg transition duration-300">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold">
            {transaction.type} - {transaction.devise}
          </h2>
          <p className="text-sm text-gray-500">
            Utilisateur : {transaction.utilisateur}
          </p>
          <p className="text-sm text-gray-500">
            Date : {new Date(transaction.date).toLocaleDateString()}
          </p>
        </div>
        <div className="text-right">
          <p
            className={`text-xl font-bold ${
              transaction.type === "Achat" ? "text-green-600" : "text-red-600"
            }`}
          >
            {transaction.montant} {transaction.devise}
          </p>
          <p className="text-sm text-gray-400">ID : {transaction.id}</p>
        </div>
      </div>
    </div>
  );
}

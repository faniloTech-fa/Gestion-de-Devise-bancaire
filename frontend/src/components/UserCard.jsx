import React from "react";

export default function UserCard({ user }) {
  return (
    <div className="max-w-sm rounded-2xl shadow-md p-4 bg-white hover:shadow-lg transition duration-300">
      <div className="flex items-center space-x-4">
        <img
          className="w-16 h-16 rounded-full border"
          src={user.avatar || "../assets/images/Fanilo.jpg"}
          alt={`${user.nom} ${user.prenom}`}
        />
        <div>
          <h2 className="text-lg font-semibold">
            {user.nom} {user.prenom}
          </h2>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="text-sm text-gray-600">Rôle : {user.role}</p>
        </div>
      </div>
    </div>
  );
}

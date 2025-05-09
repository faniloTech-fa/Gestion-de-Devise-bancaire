import React from "react";
import {
  BellIcon,
  MagnifyingGlassIcon as SearchIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";


export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-lg font-bold text-gray-900 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            SYSTEME DE GESTION DE DEVISE ET DE COUR DE CHANGE D'UNE BANQUE 
          </h1>

          <div className="flex items-center space-x-4">
            <button
              type="button"
              className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Recherche"
            >
              <SearchIcon className="h-6 w-6" />
            </button>

            <button
              type="button"
              className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Notifications"
            >
              <BellIcon className="h-6 w-6" />
              <span className="sr-only">Notifications</span>
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
            </button>

            <div className="flex items-center">
              <UserCircleIcon className="h-8 w-8 text-gray-400" />
              <span className="ml-2 text-sm font-medium text-gray-700">
                Admin
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

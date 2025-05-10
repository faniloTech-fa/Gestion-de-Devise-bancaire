import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Système de Gestion de devise et de cours de changes d'une banque.
            Tous droits réservés.
          </p>
          <div className="mt-4 md:mt-0">
            <nav className="flex space-x-6">
              <Link 
                to="/confidentialite" 
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Confidentialité
              </Link>
              <Link 
                to="/utilisation" 
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Conditions
              </Link>
              <Link 
                to="/contact" 
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
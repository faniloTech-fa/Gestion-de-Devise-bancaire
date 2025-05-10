import React from 'react';
import { Link } from 'react-router-dom';

export default function Confidentialite() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Politique de Confidentialité</h1>
          <p className="text-gray-600">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
        </div>

        <div className="prose prose-sm sm:prose lg:prose-lg mx-auto">
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">1. Collecte des informations</h2>
            <p className="text-gray-600 mb-4">
              Nous recueillons des informations lorsque vous utilisez notre système de gestion de devise, notamment :
            </p>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>Vos informations de connexion et profil utilisateur</li>
              <li>Les transactions de change effectuées</li>
              <li>Les historiques de consultation des taux</li>
              <li>Les données techniques (adresse IP, type de navigateur)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">2. Utilisation des données</h2>
            <p className="text-gray-600">
              Les informations collectées servent exclusivement à :
            </p>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>Fournir et améliorer nos services</li>
              <li>Assurer la sécurité des transactions</li>
              <li>Respecter nos obligations légales</li>
              <li>Personnaliser votre expérience utilisateur</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">3. Protection des données</h2>
            <p className="text-gray-600">
              Nous implémentons des mesures de sécurité rigoureuses incluant :
            </p>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>Chiffrement AES-256 pour les données sensibles</li>
              <li>Authentification à deux facteurs</li>
              <li>Audits de sécurité réguliers</li>
              <li>Accès restreint aux données</li>
            </ul>
          </section>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              Pour toute question concernant cette politique, veuillez nous contacter à{' '}
              <Link to="/contact" className="text-blue-600 hover:underline">notre page contact</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
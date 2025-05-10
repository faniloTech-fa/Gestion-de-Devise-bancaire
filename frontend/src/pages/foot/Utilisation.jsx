import React from 'react';
import { Link } from 'react-router-dom';

export default function ConditionsUtilisation() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Conditions Générales d'Utilisation</h1>
          <p className="text-gray-600">En vigueur depuis le {new Date().toLocaleDateString('fr-FR')}</p>
        </div>

        <div className="prose prose-sm sm:prose lg:prose-lg mx-auto">
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">1. Acceptation des conditions</h2>
            <p className="text-gray-600">
              En accédant et utilisant le système de gestion de devise de la banque, vous acceptez d'être lié par ces conditions d'utilisation, 
              toutes les lois et réglementations applicables, et vous convenez que vous êtes responsable de la conformité avec toutes les lois locales applicables.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">2. Utilisation autorisée</h2>
            <p className="text-gray-600 mb-2">
              Ce système est strictement réservé à :
            </p>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 mb-4">
              <li>La consultation des taux de change en temps réel</li>
              <li>L'enregistrement et le suivi des transactions de change</li>
              <li>La génération de rapports et historiques</li>
              <li>La gestion des opérations de change autorisées</li>
            </ul>
            <p className="text-gray-600">
              Tout usage doit être conforme aux réglementations bancaires en vigueur.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">3. Restrictions d'utilisation</h2>
            <p className="text-gray-600 mb-2">
              Il est strictement interdit de :
            </p>
            <ul className="list-disc pl-5 text-gray-600 space-y-2">
              <li>Utiliser le système à des fins frauduleuses ou illégales</li>
              <li>Tenter de contourner les mesures de sécurité ou d'authentification</li>
              <li>Copier, modifier ou distribuer le contenu sans autorisation</li>
              <li>Utiliser des robots, spiders ou tout moyen d'accès automatique</li>
              <li>Porter atteinte au bon fonctionnement du système</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">4. Compte utilisateur</h2>
            <p className="text-gray-600">
              L'accès à certaines fonctionnalités nécessite la création d'un compte. Vous êtes responsable de :
            </p>
            <ul className="list-disc pl-5 text-gray-600 space-y-2 mt-2">
              <li>Maintenir la confidentialité de vos identifiants</li>
              <li>Toutes les activités survenant sous votre compte</li>
              <li>Fournir des informations exactes et à jour</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">5. Modifications</h2>
            <p className="text-gray-600">
              Nous nous réservons le droit de modifier ces conditions à tout moment. Les utilisateurs seront informés des changements majeurs.
            </p>
          </section>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600">
              Pour toute question concernant ces conditions, veuillez consulter notre{' '}
              <Link to="/confidentialite" className="text-blue-600 hover:underline">Politique de Confidentialité</Link> ou{' '}
              <Link to="/contact" className="text-blue-600 hover:underline">nous contacter</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
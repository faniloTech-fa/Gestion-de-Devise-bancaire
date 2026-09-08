import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "../services/axiosConfig";
import { format } from "date-fns";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import { getTokenData } from "../routes/authUtils";

// Enregistrer les composants nécessaires de Chart.js
ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function HomePage() {
  const tokenData = getTokenData(); // Récupération des données du token
  console.log("Token data:", tokenData); // Debug

  const isClient = tokenData?.role === "Client"; // Vérification du rôle
  console.log("Is client:", isClient); // Debug

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    transactionsParDevise: [],
    montantPeriod: {},
    benefices: 0,
    pertes: 0,
  });
  const [dateRange, setDateRange] = useState({
    start: format(
      new Date(new Date().setMonth(new Date().getMonth() - 1)),
      "yyyy-MM-dd"
    ),
    end: format(new Date(), "yyyy-MM-dd"),
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        console.log("Fetching stats for role:", tokenData?.role); // Debug

        if (isClient) {
          // Requête spécifique pour le client
          console.log("Fetching client-specific data"); // Debug
          const deviseRes = await axios.get(
            "/transaction/nombreTransactionParDeviseUtilisateur"
          );
          console.log("Client transactions data:", deviseRes.data); // Debug

          setStats({
            transactionsParDevise: deviseRes.data,
            montantPeriod: {},
            benefices: 0,
            pertes: 0,
          });
        } else {
          // Requêtes pour admin/employé
          console.log("Fetching admin data"); // Debug
          const [
            deviseRes,
            montantRes,
            beneficesRes,
            pertesRes,
            totalNombreRes,
          ] = await Promise.all([
            axios.get("/transaction/nombreTransactionParDevise"),
            axios.get(
              `/transaction/montantParPeriode?dateDebut=${dateRange.start}&dateFin=${dateRange.end}`
            ),
            axios.get(
              `/transaction/beneficePeriode?dateDebut=${dateRange.start}&dateFin=${dateRange.end}`
            ),
            axios.get(
              `/transaction/pertePeriode?dateDebut=${dateRange.start}&dateFin=${dateRange.end}`
            ),
            axios.get("/transaction/totalNombre"), // <-- nouvelle route pour total nombre transactions
          ]);

          console.log("Admin transactions data:", deviseRes.data); // Debug

          setStats({
            transactionsParDevise: deviseRes.data,
            montantPeriod: montantRes.data,
            benefices: beneficesRes.data.totalBenefices || 0,
            pertes: pertesRes.data.totalPertes || 0,
            totalTransactions: totalNombreRes.data.totalTransactions || 0, // Ajouté
          });
        }
      } catch (error) {
        console.error("Erreur lors du chargement des statistiques:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [dateRange, isClient, tokenData?.role]); // Ajout de tokenData.role aux dépendances

  // Données pour le graphique circulaire (transactions par devise)
  const pieData = {
    labels: stats.transactionsParDevise.map((item) => item.devise),
    datasets: [
      {
        data: stats.transactionsParDevise.map(
          (item) => item.nombreTransactions
        ),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
        ],
        hoverBackgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
        ],
      },
    ],
  };

  console.log("Pie chart data:", pieData); // Debug

  // Données pour le graphique à barres (bénéfices/pertes et montant total)
  const barData = {
    labels: ["Montant Total", "Bénéfices", "Pertes"],
    datasets: [
      {
        label: "Montant",
        data: [
          stats.montantPeriod.totalMontant || 0,
          stats.benefices || 0,
          Math.abs(stats.pertes) || 0,
        ],
        backgroundColor: [
          "rgba(54, 162, 235, 0.6)", // Bleu pour montant total
          "rgba(75, 192, 192, 0.6)", // Vert pour bénéfices
          "rgba(255, 99, 132, 0.6)", // Rouge pour pertes
        ],
        borderColor: [
          "rgba(54, 162, 235, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(255, 99, 132, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Titre principal */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Bienvenue sur votre tableau de bord
      </h1>

      {/* Section Accès rapide - masquée pour les clients */}
      {
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Accès rapide
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Carte Transactions */}
            <Link
              to="/transactions"
              className="group bg-blue-50 p-6 rounded-lg border border-blue-100 hover:border-blue-300 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center mb-3">
                <div className="p-3 mr-4 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-blue-800">
                  Transactions
                </h3>
              </div>
              <p className="text-sm text-blue-600">
                Consulter l'historique des transactions
              </p>
              <div className="mt-4 text-blue-500 text-sm font-medium flex items-center">
                Accéder
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>

            {/* Carte Devises */}
            <Link
              to="/devises"
              className="group bg-green-50 p-6 rounded-lg border border-green-100 hover:border-green-300 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center mb-3">
                <div className="p-3 mr-4 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-green-800">Devises</h3>
              </div>
              <p className="text-sm text-green-600">
                Gérer les devises et taux de change
              </p>
              <div className="mt-4 text-green-500 text-sm font-medium flex items-center">
                Accéder
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>

            {/* Carte Utilisateurs - visible seulement pour admin */}
            {(tokenData?.role === "Administrateur" ||
              tokenData?.role === "Caisseur") && (
              <Link
                to="/utilisateurs"
                className="group bg-purple-50 p-6 rounded-lg border border-purple-100 hover:border-purple-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center mb-3">
                  <div className="p-3 mr-4 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-purple-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-purple-800">
                    Utilisateurs
                  </h3>
                </div>
                <p className="text-sm text-purple-600">
                  Gérer les comptes utilisateurs
                </p>
                <div className="mt-4 text-purple-500 text-sm font-medium flex items-center">
                  Accéder
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            )}
          </div>
        </div>
      }

      {/* Section Statistiques */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-700">
            {isClient ? "Vos statistiques" : "Statistiques récentes"}
          </h2>
          {!isClient && (
            <div className="flex space-x-4">
              <input
                type="date"
                name="start"
                value={dateRange.start}
                onChange={handleDateChange}
                className="border rounded p-2 text-sm"
              />
              <span className="self-center">à</span>
              <input
                type="date"
                name="end"
                value={dateRange.end}
                onChange={handleDateChange}
                className="border rounded p-2 text-sm"
              />
            </div>
          )}
        </div>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div
            className={
              isClient
                ? "grid grid-cols-1"
                : "grid grid-cols-1 lg:grid-cols-2 gap-8"
            }
          >
            {/* Graphique circulaire - Transactions par devise */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-700 mb-4">
                {isClient
                  ? "Vos transactions par devise"
                  : "Répartition des transactions par devise"}
              </h3>
              <div className="h-64">
                <Pie
                  data={pieData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "right",
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* Graphique à barres - Bénéfices et pertes - masqué pour les clients */}
            {!isClient ? (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-700 mb-4">
                  Bénéfices et pertes (
                  {format(new Date(dateRange.start), "dd/MM/yyyy")} -{" "}
                  {format(new Date(dateRange.end), "dd/MM/yyyy")})
                </h3>
                <div className="h-64">
                  <Bar
                    data={barData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          beginAtZero: true,
                        },
                      },
                    }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-gray-600">Total Transactions</p>
                    <p className="font-bold">{stats.totalTransactions || 0}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded">
                    <p className="text-sm text-gray-600">Bénéfices</p>
                    <p className="font-bold">{stats.benefices || 0} </p>
                  </div>
                  <div className="bg-red-50 p-3 rounded">
                    <p className="text-sm text-gray-600">Pertes</p>
                    <p className="font-bold">{Math.abs(stats.pertes) || 0} </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
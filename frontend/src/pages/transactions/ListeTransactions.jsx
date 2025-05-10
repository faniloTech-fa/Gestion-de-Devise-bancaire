import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/DataTable";
import Spinner from "../../components/Spinner";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import { getTokenData } from "../../routes/authUtils";

const ListeTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [devises, setDevises] = useState([]);
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
  });
  const [currentUserRole, setCurrentUserRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Récupérer le rôle de l'utilisateur connecté
    const tokenData = getTokenData();
    if (tokenData) {
      setCurrentUserRole(tokenData.role);
    }

    const fetchData = async () => {
      try {
        console.log("Début du chargement des transactions...");
        const [transactionsResponse, devisesResponse, utilisateursResponse] =
          await Promise.all([
            axios.get("/transaction/liste"),
            axios.get("/devise/liste"),
            axios.get("/utilisateur/liste"),
          ]);

        setTransactions(transactionsResponse.data || []);
        setDevises(devisesResponse.data?.devises || []);
        setUtilisateurs(utilisateursResponse.data?.utilisateurs || []);
      } catch (error) {
        console.error("Erreur de chargement:", error);
        toast.error(`Erreur lors du chargement: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getDeviseName = (codeISO) => {
    return codeISO || "Inconnue";
  };

  const getUtilisateurName = (utilisateurId) => {
    const utilisateur = utilisateurs.find((u) => u.id === utilisateurId);
    return utilisateur ? utilisateur.nom : "Inconnu";
  };

  const formatMontant = (montant) => {
    return new Intl.NumberFormat("fr-FR", {
    }).format(montant);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Confirmez la suppression de cette transaction?")) {
      try {
        await axios.delete(`/transaction/supprimer/${id}`);
        toast.success("Transaction supprimée avec succès");
        setTransactions(transactions.filter((t) => t.id !== id));
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Erreur lors de la suppression"
        );
      }
    }
  };

  const handleExportExcel = async () => {
    try {
      setExportLoading((prev) => ({ ...prev, excel: true }));

      const response = await axios.get("/transaction/exporterExcel", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "transactions.xlsx");
      document.body.appendChild(link);
      link.click();

      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Export Excel généré avec succès");
    } catch (error) {
      console.error("Erreur lors de l'export Excel:", error);
      toast.error("Erreur lors de la génération du fichier Excel");
    } finally {
      setExportLoading((prev) => ({ ...prev, excel: false }));
    }
  };

  const handleExportPDF = async () => {
    try {
      setExportLoading((prev) => ({ ...prev, pdf: true }));

      const iframe = document.createElement("iframe");
      iframe.style.display = "none";
      document.body.appendChild(iframe);

      iframe.src = `${axios.defaults.baseURL}/transaction/ExporterPDF`;

      setTimeout(() => {
        document.body.removeChild(iframe);
        setExportLoading((prev) => ({ ...prev, pdf: false }));
        toast.success("Export PDF généré avec succès");
      }, 3000);
    } catch (error) {
      console.error("Erreur lors de l'export PDF:", error);
      toast.error("Erreur lors de la génération du fichier PDF");
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  // Fonction pour déterminer si les actions doivent être désactivées
  const shouldDisableActions = () => {
    return currentUserRole === 'Client';
  };

  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
      width: "80px",
    },
    {
      name: "Devise Source",
      selector: (row) => row.deviseSource,
      sortable: true,
      cell: (row) => getDeviseName(row.deviseSource),
    },
    {
      name: "Devise Cible",
      selector: (row) => row.deviseCible,
      sortable: true,
      cell: (row) => getDeviseName(row.deviseCible),
    },
    {
      name: "Montant",
      selector: (row) => row.montant,
      sortable: true,
      cell: (row) => formatMontant(row.montant),
    },
    {
      name: "Montant Converti",
      selector: (row) => row.montantConverti,
      sortable: true,
      cell: (row) => formatMontant(row.montantConverti),
    },
    {
      name: "Utilisateur",
      selector: (row) => row.utilisateur,
      sortable: true,
    },
    {
      name: "Date",
      selector: (row) => new Date(row.dateTransaction).toLocaleDateString(),
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/transactions/modifier/${row.id}`);
            }}
            disabled={shouldDisableActions()}
            className={`px-2 py-1 rounded text-sm ${
              shouldDisableActions()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-yellow-500 text-white hover:bg-yellow-600'
            }`}
          >
            Modifier
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(row.id);
            }}
            disabled={shouldDisableActions()}
            className={`px-2 py-1 rounded text-sm ${
              shouldDisableActions()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-red-500 text-white hover:bg-red-600'
            }`}
          >
            Supprimer
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
    },
  ];

  if (loading) return <Spinner />;

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Liste des Transactions
        </h1>
        <div className="flex space-x-2">
          <button
            onClick={() => navigate("/transactions/ajouter")}
            className={`px-4 py-2 rounded transition-colors bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            Nouvelle transaction
          </button>
          <button
            onClick={handleExportExcel}
            disabled={exportLoading.excel}
            className={`px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center ${
              exportLoading.excel ? 'opacity-50' : ''
            }`}
          >
            {exportLoading.excel ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Génération...
              </>
            ) : (
              "Exporter Excel"
            )}
          </button>
          <button
            onClick={handleExportPDF}
            disabled={exportLoading.pdf}
            className={`px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center ${
              exportLoading.pdf ? 'opacity-50' : ''
            }`}
          >
            {exportLoading.pdf ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Génération...
              </>
            ) : (
              "Exporter PDF"
            )}
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
          >
            Actualiser
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={Array.isArray(transactions) ? transactions : []}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 25, 50, 100]}
        searchable
        searchPlaceholder="Rechercher par client, devise ou date..."
        noDataComponent={
          <div className="p-4 text-center text-gray-500">
            {transactions.length === 0
              ? "Aucune transaction trouvée"
              : "Chargement..."}
          </div>
        }
        striped
        highlightOnHover
        onRowClicked={(row) => navigate(`/transactions/details/${row.id}`)}
      />
    </div>
  );
};
export default ListeTransactions;
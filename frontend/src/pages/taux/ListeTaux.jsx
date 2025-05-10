// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import DataTable from "../../components/DataTable";
// import Spinner from "../../components/Spinner";
// import { toast } from "react-toastify";
// import axios from "../../services/axiosConfig";

// const ListeTaux = () => {
//   const [tauxList, setTauxList] = useState([]);
//   const [devises, setDevises] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         console.log("Début du chargement des données...");
//         const [tauxResponse, devisesResponse] = await Promise.all([
//           axios.get("/taux/liste"),
//           axios.get("/devise/liste"),
//         ]);

//         console.log("Réponse complète taux:", tauxResponse);
//         console.log("Réponse complète devises:", devisesResponse);

//         // Gestion plus robuste des données
//         const tauxData = tauxResponse.data?.taux || tauxResponse.data || [];
//         const devisesData =
//           devisesResponse.data?.devises || devisesResponse.data || [];

//         setTauxList(Array.isArray(tauxData) ? tauxData : []);
//         setDevises(Array.isArray(devisesData) ? devisesData : []);
//       } catch (error) {
//         console.error("Erreur complète:", {
//           message: error.message,
//           response: error.response,
//           config: error.config,
//         });
//         toast.error(`Erreur lors du chargement: ${error.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const getDeviseName = (deviseId) => {
//     const devise = devises.find((d) => d.id === deviseId);
//     return devise ? `${devise.codeISO} - ${devise.nom}` : "Inconnue";
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Êtes-vous sûr de vouloir supprimer ce taux?")) {
//       try {
//         await axios.delete(`/taux/supprimer/${id}`);
//         toast.success("Taux supprimé avec succès");
//         setTauxList(tauxList.filter((taux) => taux.id !== id));
//       } catch (error) {
//         toast.error("Erreur lors de la suppression");
//       }
//     }
//   };

//   const columns = [
//     {
//       name: "ID",
//       selector: (row) => row.id,
//       sortable: true,
//       width: "80px",
//     },
//     {
//       name: "Devise",
//       selector: (row) => getDeviseName(row.deviseId),
//       sortable: true,
//     },
//     {
//       name: "Taux Achat",
//       selector: (row) => row.tauxAchat,
//       sortable: true,
//       cell: (row) => <span className="font-semibold">{row.tauxAchat}</span>,
//     },
//     {
//       name: "Taux Vente",
//       selector: (row) => row.tauxVente,
//       sortable: true,
//       cell: (row) => <span className="font-semibold">{row.tauxVente}</span>,
//     },
//     {
//       name: "Date",
//       selector: (row) => new Date(row.dateChange).toLocaleDateString(),
//       sortable: true,
//     },
//     {
//       name: "Actions",
//       cell: (row) => (
//         <div className="flex space-x-2">
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               navigate(`/taux/modifier/${row.id}`);
//             }}
//             className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
//           >
//             Modifier
//           </button>
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               handleDelete(row.id);
//             }}
//             className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
//           >
//             Supprimer
//           </button>
//         </div>
//       ),
//       ignoreRowClick: true,
//       allowOverflow: true,
//     },
//   ];

//   if (loading) return <Spinner />;

//   return (
//     <div className="p-4">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">
//           Liste des Taux de Change
//         </h1>
//         <div className="flex space-x-2">
//           <button
//             onClick={() => navigate("/taux/ajouter")}
//             className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
//           >
//             Ajouter un taux
//           </button>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
//           >
//             Actualiser
//           </button>
//         </div>
//       </div>

//       <DataTable
//         columns={columns}
//         data={Array.isArray(tauxList) ? tauxList : []} // Garantir que data est un tableau
//         pagination
//         paginationPerPage={10}
//         paginationRowsPerPageOptions={[10, 25, 50, 100]}
//         searchable
//         searchPlaceholder="Rechercher par devise ou date..."
//         noDataComponent={
//           <div className="p-4 text-center text-gray-500">
//             {tauxList === null
//               ? "Chargement..."
//               : "Aucun taux de change trouvé"}
//           </div>
//         }
//         striped
//         highlightOnHover
//         onRowClicked={(row) => navigate(`/taux/details/${row.id}`)}
//       />
//     </div>
//   );
// };

// export default ListeTaux;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/DataTable";
import Spinner from "../../components/Spinner";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import { getTokenData } from "../../routes/authUtils";

const ListeTaux = () => {
  const [tauxList, setTauxList] = useState([]);
  const [devises, setDevises] = useState([]);
  const [loading, setLoading] = useState(true);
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
        console.log("Début du chargement des données...");
        const [tauxResponse, devisesResponse] = await Promise.all([
          axios.get("/taux/liste"),
          axios.get("/devise/liste"),
        ]);

        console.log("Réponse complète taux:", tauxResponse);
        console.log("Réponse complète devises:", devisesResponse);

        // Gestion plus robuste des données
        const tauxData = tauxResponse.data?.taux || tauxResponse.data || [];
        const devisesData =
          devisesResponse.data?.devises || devisesResponse.data || [];

        setTauxList(Array.isArray(tauxData) ? tauxData : []);
        setDevises(Array.isArray(devisesData) ? devisesData : []);
      } catch (error) {
        console.error("Erreur complète:", {
          message: error.message,
          response: error.response,
          config: error.config,
        });
        toast.error(`Erreur lors du chargement: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getDeviseName = (deviseId) => {
    const devise = devises.find((d) => d.id === deviseId);
    return devise ? `${devise.codeISO} - ${devise.nom}` : "Inconnue";
  };

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce taux?")) {
      try {
        await axios.delete(`/taux/supprimer/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        toast.success("Taux supprimé avec succès");
        setTauxList(tauxList.filter((taux) => taux.id !== id));
      } catch (error) {
        toast.error("Erreur lors de la suppression");
      }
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
      name: "Devise",
      selector: (row) => getDeviseName(row.deviseId),
      sortable: true,
    },
    {
      name: "Taux Achat",
      selector: (row) => row.tauxAchat,
      sortable: true,
      cell: (row) => <span className="font-semibold">{row.tauxAchat}</span>,
    },
    {
      name: "Taux Vente",
      selector: (row) => row.tauxVente,
      sortable: true,
      cell: (row) => <span className="font-semibold">{row.tauxVente}</span>,
    },
    {
      name: "Date",
      selector: (row) => new Date(row.dateChange).toLocaleDateString(),
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/taux/modifier/${row.id}`);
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
          Liste des Taux de Change
        </h1>
        <div className="flex space-x-2">
          <button
            onClick={() => navigate("/taux/ajouter")}
            disabled={shouldDisableActions()}
            className={`px-4 py-2 rounded transition-colors ${
              shouldDisableActions()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            Ajouter un taux
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Actualiser
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={Array.isArray(tauxList) ? tauxList : []}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 25, 50, 100]}
        searchable
        searchPlaceholder="Rechercher par devise ou date..."
        noDataComponent={
          <div className="p-4 text-center text-gray-500">
            {tauxList === null
              ? "Chargement..."
              : "Aucun taux de change trouvé"}
          </div>
        }
        striped
        highlightOnHover
        onRowClicked={(row) => navigate(`/taux/details/${row.id}`)}
      />
    </div>
  );
};

export default ListeTaux;
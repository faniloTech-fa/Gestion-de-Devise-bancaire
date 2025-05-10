// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import DataTable from "../../components/DataTable";
// import Spinner from "../../components/Spinner";
// import { toast } from "react-toastify";
// import axios from "../../services/axiosConfig";

// const ListeUtilisateurs = () => {
//   const [utilisateurs, setUtilisateurs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchUtilisateurs();
//   }, []);

//   const fetchUtilisateurs = async () => {
//     try {
//       const response = await axios.get("/utilisateur/liste");
//       setUtilisateurs(response.data.utilisateurs);
//     } catch (error) {
//       console.error("Erreur lors de la récupération des utilisateurs:", error);
//       toast.error("Erreur lors du chargement des utilisateurs");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSupprimer = async (id) => {
//     if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
//       try {
//         await axios.delete(`/utilisateur/supprimer/${id}`, {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`
//           }
//         });
//         toast.success("Utilisateur supprimé avec succès !");
//         fetchUtilisateurs();
//       } catch (error) {
//         console.error("Erreur lors de la suppression de l'utilisateur:", error);
//         toast.error(error.response?.data?.error || "Erreur lors de la suppression");
//       }
//     }
//   };

//   const columns = [
//     {
//       name: "ID",
//       selector: (row) => row.id,
//       sortable: true,
//     },
//     {
//       name: "Nom",
//       selector: (row) => row.nom,
//       sortable: true,
//     },
//     {
//       name: "Email",
//       selector: (row) => row.email,
//       sortable: true,
//     },
//     {
//       name: "Rôle",
//       selector: (row) => row.role,
//       sortable: true,
//       cell: (row) => (
//         <span className={`px-2 py-1 rounded-full text-xs ${
//           row.role === 'Administrateur' 
//             ? 'bg-blue-100 text-blue-800' 
//             : 'bg-green-100 text-green-800'
//         }`}>
//           {row.role}
//         </span>
//       ),
//     },
//     {
//       name: "Actions",
//       cell: (row) => (
//         <div className="flex space-x-2">
//           <button
//   onClick={() => navigate(`/utilisateurs/modifier/${row.id}`)}
//   className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
// >
//   Modifier
// </button>
//           <button
//             onClick={() => handleSupprimer(row.id)}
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
//         <h1 className="text-2xl font-bold text-gray-800">Liste des Utilisateurs</h1>
//         <button
//           onClick={() => navigate("/utilisateurs/ajouter")}
//           className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
//         >
//           Ajouter un utilisateur
//         </button>
//       </div>

//       <DataTable
//         columns={columns}
//         data={utilisateurs}
//         pagination
//         paginationPerPage={10}
//         paginationRowsPerPageOptions={[10, 25, 50, 100]}
//         searchable
//         searchPlaceholder="Rechercher par nom, email ou rôle..."
//         noDataComponent={
//           <div className="p-4 text-center text-gray-500">
//             Aucun utilisateur trouvé
//           </div>
//         }
//         striped
//         highlightOnHover
//       />
//     </div>
//   );
// };

// export default ListeUtilisateurs;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/DataTable";
import Spinner from "../../components/Spinner";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import { getTokenData } from "../../routes/authUtils";

const ListeUtilisateurs = () => {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserRole, setCurrentUserRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Récupérer le rôle de l'utilisateur connecté
    const tokenData = getTokenData();
    if (tokenData) {
      setCurrentUserRole(tokenData.role);
    }
    
    fetchUtilisateurs();
  }, []);

  const fetchUtilisateurs = async () => {
    try {
      const response = await axios.get("/utilisateur/liste");
      setUtilisateurs(response.data.utilisateurs);
    } catch (error) {
      console.error("Erreur lors de la récupération des utilisateurs:", error);
      toast.error("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  const handleSupprimer = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
      try {
        await axios.delete(`/utilisateur/supprimer/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        toast.success("Utilisateur supprimé avec succès !");
        fetchUtilisateurs();
      } catch (error) {
        console.error("Erreur lors de la suppression de l'utilisateur:", error);
        toast.error(error.response?.data?.error || "Erreur lors de la suppression");
      }
    }
  };

  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: "Nom",
      selector: (row) => row.nom,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
    },
    {
      name: "Rôle",
      selector: (row) => row.role,
      sortable: true,
      cell: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          row.role === 'Administrateur' 
            ? 'bg-blue-100 text-blue-800' 
            : row.role === 'Caisseur'
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {row.role}
        </span>
      ),
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => navigate(`/utilisateurs/modifier/${row.id}`)}
            disabled={currentUserRole !== 'Administrateur'}
            className={`px-2 py-1 rounded text-sm ${
              currentUserRole === 'Administrateur' 
                ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Modifier
          </button>
          <button
            onClick={() => handleSupprimer(row.id)}
            disabled={currentUserRole !== 'Administrateur'}
            className={`px-2 py-1 rounded text-sm ${
              currentUserRole === 'Administrateur' 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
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
        <h1 className="text-2xl font-bold text-gray-800">Liste des Utilisateurs</h1>
        <button
          onClick={() => navigate("/utilisateurs/ajouter")}
          disabled={currentUserRole !== 'Administrateur'}
          className={`px-4 py-2 rounded transition-colors ${
            currentUserRole === 'Administrateur'
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Ajouter un utilisateur
        </button>
      </div>

      <DataTable
        columns={columns}
        data={utilisateurs}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 25, 50, 100]}
        searchable
        searchPlaceholder="Rechercher par nom, email ou rôle..."
        noDataComponent={
          <div className="p-4 text-center text-gray-500">
            Aucun utilisateur trouvé
          </div>
        }
        striped
        highlightOnHover
      />
    </div>
  );
};

export default ListeUtilisateurs;
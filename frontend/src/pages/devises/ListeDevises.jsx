import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../../components/DataTable";
import Spinner from "../../components/Spinner";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";

const ListeDevises = () => {
  const [devises, setDevises] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDevises = async () => {
      try {
        const response = await axios.get("/devise/liste");
        setDevises(response.data.devises);
      } catch (error) {
        console.error("Erreur lors de la récupération des devises:", error);
        toast.error("Erreur lors du chargement des devises");
      } finally {
        setLoading(false);
      }
    };
    fetchDevises();
  }, []);

  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
    },
    {
      name: "Code ISO",
      selector: (row) => row.codeISO,
      sortable: true,
    },
    {
      name: "Nom",
      selector: (row) => row.nom,
      sortable: true,
    },
    {
      name: "Symbole",
      selector: (row) => row.symbole,
      sortable: true,
      cell: (row) => (
        <span className="font-semibold">{row.symbole || "N/A"}</span>
      ),
    },
    {
      name: "Pays/Zone",
      selector: (row) => row.paysOuZone,
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex space-x-2">
          <button
            onClick={() => navigate(`/devises/details/${row.id}`)}
            className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
          >
            Détails
          </button>
          <button
            onClick={() => navigate(`/devises/modifier/${row.id}`)}
            className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
          >
            Modifier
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
        <h1 className="text-2xl font-bold text-gray-800">Liste des Devises</h1>
        <button
          onClick={() => navigate("/devises/ajouter")}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
        >
          Ajouter une devise
        </button>
      </div>

      <DataTable
        columns={columns}
        data={devises}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 25, 50, 100]}
        searchable
        searchPlaceholder="Rechercher par code, nom ou pays..."
        noDataComponent={
          <div className="p-4 text-center text-gray-500">
            Aucune devise trouvée
          </div>
        }
        striped
        highlightOnHover
      />
    </div>
  );
};

export default ListeDevises;

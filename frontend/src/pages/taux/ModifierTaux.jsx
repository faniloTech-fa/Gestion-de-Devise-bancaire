import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const ModifierTaux = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    deviseId: "",
    tauxAchat: "",
    tauxVente: "",
    dateChange: new Date().toISOString().split("T")[0],
  });

  const [devises, setDevises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Chargement en parallèle
        const [devisesResponse, tauxResponse] = await Promise.all([
          axios.get("/devise/liste"),
          axios.get(`/taux/afficherTauxParId/${id}`),
        ]);

        // Vérification des réponses
        if (!devisesResponse?.data?.devises) {
          throw new Error("Données des devises manquantes");
        }

        if (!tauxResponse?.data?.taux) {
          throw new Error("Données du taux manquantes");
        }

        setDevises(devisesResponse.data.devises);

        const { taux } = tauxResponse.data;
        setFormData({
          deviseId: taux.deviseId,
          tauxAchat: taux.tauxAchat,
          tauxVente: taux.tauxVente,
          dateChange:
            taux.dateChange.split("T")[0] ||
            new Date().toISOString().split("T")[0],
        });
      } catch (error) {
        console.error("Erreur lors du chargement:", {
          message: error.message,
          responseData: error.response?.data,
          status: error.response?.status,
        });

        toast.error(error.message || "Erreur lors du chargement des données");

        if (error.response?.status === 404) {
          navigate("/taux", {
            replace: true,
            state: { error: "Taux non trouvé" },
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      await axios.put(`/taux/modifier/${id}`, formData);
      toast.success("Taux modifié avec succès !");
      navigate("/taux");
    } catch (error) {
      const response = error.response;

      if (response?.status === 400 || response?.status === 409) {
        const serverError = response.data?.error;

        if (typeof serverError === "string") {
          toast.error(serverError);
        } else if (typeof serverError === "object") {
          setErrors(serverError);
          toast.error("Veuillez corriger les erreurs dans le formulaire");
        } else {
          toast.error(
            response.data?.message || "Erreur lors de la modification"
          );
        }
      } else {
        toast.error("Une erreur inattendue est survenue");
      }

      console.error("Erreur API:", {
        status: response?.status,
        data: response?.data,
        config: error.config,
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate("/taux")}
          className="mr-2 p-1 rounded-full hover:bg-gray-100"
        >
          <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">
          Modifier un Taux de Change
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Devise *
          </label>
          <select
            name="deviseId"
            value={formData.deviseId}
            onChange={handleChange}
            className={`mt-1 p-2 block w-full border rounded ${
              errors.deviseId ? "border-red-500" : ""
            }`}
            required
          >
            <option value="">Sélectionnez une devise</option>
            {devises.map((devise) => (
              <option key={devise.id} value={devise.id}>
                {devise.codeISO} - {devise.nom}
              </option>
            ))}
          </select>
          {errors.deviseId && (
            <p className="mt-1 text-sm text-red-600">{errors.deviseId}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Taux d'achat *
          </label>
          <input
            type="number"
            name="tauxAchat"
            value={formData.tauxAchat}
            onChange={handleChange}
            step="0.0001"
            min="0"
            className={`mt-1 p-2 block w-full border rounded ${
              errors.tauxAchat ? "border-red-500" : ""
            }`}
            required
          />
          {errors.tauxAchat && (
            <p className="mt-1 text-sm text-red-600">{errors.tauxAchat}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Taux de vente *
          </label>
          <input
            type="number"
            name="tauxVente"
            value={formData.tauxVente}
            onChange={handleChange}
            step="0.0001"
            min="0"
            className={`mt-1 p-2 block w-full border rounded ${
              errors.tauxVente ? "border-red-500" : ""
            }`}
            required
          />
          {errors.tauxVente && (
            <p className="mt-1 text-sm text-red-600">{errors.tauxVente}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Date *
          </label>
          <input
            type="date"
            name="dateChange"
            value={formData.dateChange}
            onChange={handleChange}
            className={`mt-1 p-2 block w-full border rounded ${
              errors.dateChange ? "border-red-500" : ""
            }`}
            required
          />
          {errors.dateChange && (
            <p className="mt-1 text-sm text-red-600">{errors.dateChange}</p>
          )}
        </div>

        <div className="flex justify-end pt-4 space-x-3">
          <button
            type="button"
            onClick={() => navigate("/taux")}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {saving ? (
              <span className="flex items-center">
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
                Enregistrement...
              </span>
            ) : (
              "Enregistrer"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ModifierTaux;

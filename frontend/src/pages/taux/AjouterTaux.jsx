import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const AjouterTaux = () => {
  const [formData, setFormData] = useState({
    deviseId: "",
    tauxAchat: "",
    tauxVente: "",
    dateChange: new Date().toISOString().split("T")[0],
  });

  const [devises, setDevises] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDevises = async () => {
      try {
        const response = await axios.get("/devise/liste");
        setDevises(response.data.devises || []);
      } catch (error) {
        console.error("Erreur lors du chargement des devises:", error);
        toast.error("Erreur lors du chargement des devises");
      }
    };

    fetchDevises();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Effacer l'erreur quand l'utilisateur modifie le champ
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({}); // Réinitialiser les erreurs

    try {
      await axios.post(`/taux/ajouter/${formData.deviseId}`, formData);
      toast.success("Taux ajouté avec succès !");
      navigate("/taux");
    } catch (error) {
      const response = error.response;

      // Gestion des erreurs de validation du serveur
      if (response?.status === 400 || response?.status === 409) {
        const serverError = response.data?.error;

        if (typeof serverError === "string") {
          // Erreur simple comme "Un taux existe déjà"
          toast.error(serverError);
        } else if (typeof serverError === "object") {
          // Erreurs de validation multiples
          setErrors(serverError);
          toast.error("Veuillez corriger les erreurs dans le formulaire");
        } else {
          toast.error(
            response.data?.message || "Erreur lors de l'ajout du taux"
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
      setLoading(false);
    }
  };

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
          Ajouter un Taux de Change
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

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? (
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

export default AjouterTaux;

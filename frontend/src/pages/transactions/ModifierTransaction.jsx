import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const ModifierTransaction = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    montant: "",
    deviseSource: "",
    deviseCible: "",
    dateTransaction: new Date().toISOString().split("T")[0],
    utilisateurId: "3",
  });

  const [devises, setDevises] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [resultatConversion, setResultatConversion] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Chargement en parallèle des devises et de la transaction
        const [devisesResponse, transactionResponse] = await Promise.all([
          axios.get("/devise/liste"),
          axios.get(`/transaction/affichageParId/${id}`),
        ]);

        setDevises(devisesResponse.data.devises || []);

        const transaction =
          transactionResponse.data.transaction || transactionResponse.data;

        if (!transaction) {
          throw new Error("Transaction non trouvée");
        }

        setFormData({
          montant: transaction.montant?.toString() || "",
          deviseSource: transaction.deviseSource || "",
          deviseCible: transaction.deviseCible || "",
          dateTransaction:
            transaction.dateTransaction?.split("T")[0] ||
            new Date().toISOString().split("T")[0],
          utilisateurId: transaction.utilisateurId?.toString() || "3",
        });
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        toast.error(
          error.response?.data?.message ||
            "Erreur lors du chargement des données"
        );
        navigate("/transactions", { replace: true });
      } finally {
        setInitialLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Effacer l'erreur si le champ est modifié
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    // Réinitialiser le résultat si les données de conversion changent
    if (["montant", "deviseSource", "deviseCible"].includes(name)) {
      setResultatConversion(null);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (
      !formData.montant ||
      isNaN(formData.montant) ||
      parseFloat(formData.montant) <= 0
    ) {
      newErrors.montant = "Montant invalide";
    }

    if (!formData.deviseSource) {
      newErrors.deviseSource = "Devise source requise";
    }

    if (!formData.deviseCible) {
      newErrors.deviseCible = "Devise cible requise";
    }

    if (formData.deviseSource === formData.deviseCible) {
      newErrors.deviseCible = "Les devises doivent être différentes";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Veuillez corriger les erreurs dans le formulaire");
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const payload = {
        montant: parseFloat(formData.montant),
        deviseSource: formData.deviseSource,
        deviseCible: formData.deviseCible,
        dateTransaction: new Date(formData.dateTransaction).toISOString(),
        utilisateurId: parseInt(formData.utilisateurId),
      };

      console.log("Envoi des données:", payload); // Pour débogage

      const response = await axios.put(`/transaction/modifier/${id}`, payload);

      if (response.data.error) {
        throw new Error(response.data.error);
      }

      toast.success("Transaction modifiée avec succès !");

      // Afficher les résultats de conversion
      if (response.data.montantConverti) {
        setResultatConversion({
          montantConverti: response.data.montantConverti,
          marge: response.data.marge,
          tauxUtilisé: response.data.tauxUtilisé,
        });
      }

      // Redirection après un délai
      setTimeout(() => navigate("/transactions"), 1500);
    } catch (error) {
      console.error("Erreur détaillée:", {
        message: error.message,
        response: error.response?.data,
        config: error.config,
      });

      const errorMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Erreur lors de la modification";

      toast.error(`Échec de la modification: ${errorMessage}`);

      // Affichage des erreurs de validation
      if (error.response?.status === 400 && error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate("/transactions")}
          className="mr-2 p-1 rounded-full hover:bg-gray-100"
          aria-label="Retour"
        >
          <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">
          Modifier la transaction
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="montant"
            className="block text-sm font-medium text-gray-700"
          >
            Montant *
          </label>
          <input
            type="number"
            id="montant"
            name="montant"
            value={formData.montant}
            onChange={handleChange}
            step="0.01"
            min="0.01"
            className={`mt-1 block w-full rounded-md shadow-sm ${
              errors.montant ? "border-red-500" : "border-gray-300"
            } p-2 border`}
            required
            aria-invalid={!!errors.montant}
            aria-describedby={errors.montant ? "montant-error" : undefined}
          />
          {errors.montant && (
            <p id="montant-error" className="mt-1 text-sm text-red-600">
              {errors.montant}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="deviseSource"
            className="block text-sm font-medium text-gray-700"
          >
            Devise source *
          </label>
          <select
            id="deviseSource"
            name="deviseSource"
            value={formData.deviseSource}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md shadow-sm ${
              errors.deviseSource ? "border-red-500" : "border-gray-300"
            } p-2 border`}
            required
            aria-invalid={!!errors.deviseSource}
            aria-describedby={
              errors.deviseSource ? "deviseSource-error" : undefined
            }
          >
            <option value="">Sélectionnez une devise</option>
            {devises.map((devise) => (
              <option key={`source-${devise.id}`} value={devise.codeISO}>
                {devise.codeISO} - {devise.nom}
              </option>
            ))}
          </select>
          {errors.deviseSource && (
            <p id="deviseSource-error" className="mt-1 text-sm text-red-600">
              {errors.deviseSource}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="deviseCible"
            className="block text-sm font-medium text-gray-700"
          >
            Devise cible *
          </label>
          <select
            id="deviseCible"
            name="deviseCible"
            value={formData.deviseCible}
            onChange={handleChange}
            className={`mt-1 block w-full rounded-md shadow-sm ${
              errors.deviseCible ? "border-red-500" : "border-gray-300"
            } p-2 border`}
            required
            aria-invalid={!!errors.deviseCible}
            aria-describedby={
              errors.deviseCible ? "deviseCible-error" : undefined
            }
          >
            <option value="">Sélectionnez une devise</option>
            {devises.map((devise) => (
              <option key={`cible-${devise.id}`} value={devise.codeISO}>
                {devise.codeISO} - {devise.nom}
              </option>
            ))}
          </select>
          {errors.deviseCible && (
            <p id="deviseCible-error" className="mt-1 text-sm text-red-600">
              {errors.deviseCible}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="dateTransaction"
            className="block text-sm font-medium text-gray-700"
          >
            Date de transaction *
          </label>
          <input
            type="date"
            id="dateTransaction"
            name="dateTransaction"
            value={formData.dateTransaction}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            className={`mt-1 block w-full rounded-md shadow-sm ${
              errors.dateTransaction ? "border-red-500" : "border-gray-300"
            } p-2 border`}
            required
            aria-invalid={!!errors.dateTransaction}
            aria-describedby={
              errors.dateTransaction ? "dateTransaction-error" : undefined
            }
          />
          {errors.dateTransaction && (
            <p id="dateTransaction-error" className="mt-1 text-sm text-red-600">
              {errors.dateTransaction}
            </p>
          )}
        </div>

        {resultatConversion && (
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-800">
              Résultat de la conversion
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div>
                <p className="text-sm text-gray-600">Montant converti:</p>
                <p className="font-semibold">
                  {parseFloat(resultatConversion.montantConverti).toFixed(2)}{" "}
                  {formData.deviseCible}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Marge appliquée:</p>
                <p className="font-semibold">
                  {parseFloat(resultatConversion.marge).toFixed(2)}{" "}
                  {formData.deviseCible}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-600">Taux utilisé:</p>
                <p className="font-semibold">
                  1 {formData.deviseSource} ={" "}
                  {parseFloat(resultatConversion.tauxUtilisé).toFixed(4)}{" "}
                  {formData.deviseCible}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-busy={loading}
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
              "Modifier la transaction"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ModifierTransaction;

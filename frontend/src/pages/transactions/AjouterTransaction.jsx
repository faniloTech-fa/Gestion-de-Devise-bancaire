import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { getTokenData } from "../../routes/authUtils"; // Nouvelle utilitaire

const AjouterTransaction = () => {
  const [formData, setFormData] = useState({
    montant: "",
    deviseSource: "",
    deviseCible: "",
    dateTransaction: new Date().toISOString().split("T")[0],
    utilisateurId: "", 
  });

  const [devises, setDevises] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [resultatConversion, setResultatConversion] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
        // Récupérer l'ID de l'utilisateur connecté
        const userData = getTokenData();
        if (userData && userData.id) {
          setFormData(prev => ({ ...prev, utilisateurId: userData.id }));
        }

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
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }

    if (
      name === "montant" ||
      name === "deviseSource" ||
      name === "deviseCible"
    ) {
      setResultatConversion(null);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.montant || parseFloat(formData.montant) <= 0) {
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

      // Vérification de l'utilisateur avant la validation
  const userData = getTokenData();
  if (!userData?.id) {
    toast.error("Erreur d'authentification - Veuillez vous reconnecter");
    return;
  }

  if (!validateForm()) {
    toast.error("Veuillez corriger les erreurs dans le formulaire");
    return;
  }

    if (!validateForm()) {
      toast.error("Veuillez corriger les erreurs dans le formulaire");
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const response = await axios.post("/transaction/ajouter", {
        ...formData,
        montant: parseFloat(formData.montant), // Conversion en nombre
      });

      toast.success("Transaction créée avec succès !");
      setResultatConversion({
        montantConverti: response.data.montantConverti,
        marge: response.data.marge,
        tauxUtilisé: response.data.tauxUtilisé,
      });

      navigate("/transactions");
    } catch (error) {
      console.error("Erreur API:", error);

      if (error.response) {
        const { status, data } = error.response;

        if (status === 400 || status === 409) {
          if (typeof data.error === "string") {
            toast.error(data.error);
          } else if (typeof data.error === "object") {
            setErrors(data.error);
            toast.error("Erreurs de validation");
          } else {
            toast.error(data.message || "Erreur lors de la création");
          }
        } else if (status === 500) {
          toast.error("Erreur serveur - veuillez réessayer plus tard");
        }
      } else {
        toast.error("Erreur de connexion au serveur");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate("/transactions")}
          className="mr-2 p-1 rounded-full hover:bg-gray-100"
        >
          <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
        </button>
        <h2 className="text-2xl font-bold text-gray-800">
          Créer une nouvelle transaction
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Montant *
          </label>
          <input
            type="number"
            name="montant"
            value={formData.montant}
            onChange={handleChange}
            step="0.01"
            min="0.01"
            className={`mt-1 p-2 block w-full border rounded ${
              errors.montant ? "border-red-500" : "border-gray-300"
            }`}
            required
          />
          {errors.montant && (
            <p className="mt-1 text-sm text-red-600">{errors.montant}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Devise source *
          </label>
          <select
            name="deviseSource"
            value={formData.deviseSource}
            onChange={handleChange}
            className={`mt-1 p-2 block w-full border rounded ${
              errors.deviseSource ? "border-red-500" : "border-gray-300"
            }`}
            required
          >
            <option value="">Sélectionnez une devise</option>
            {devises.map((devise) => (
              <option key={`source-${devise.id}`} value={devise.codeISO}>
                {devise.codeISO} - {devise.nom}
              </option>
            ))}
          </select>
          {errors.deviseSource && (
            <p className="mt-1 text-sm text-red-600">{errors.deviseSource}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Devise cible *
          </label>
          <select
            name="deviseCible"
            value={formData.deviseCible}
            onChange={handleChange}
            className={`mt-1 p-2 block w-full border rounded ${
              errors.deviseCible ? "border-red-500" : "border-gray-300"
            }`}
            required
          >
            <option value="">Sélectionnez une devise</option>
            {devises.map((devise) => (
              <option key={`cible-${devise.id}`} value={devise.codeISO}>
                {devise.codeISO} - {devise.nom}
              </option>
            ))}
          </select>
          {errors.deviseCible && (
            <p className="mt-1 text-sm text-red-600">{errors.deviseCible}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Date de transaction *
          </label>
          <input
            type="date"
            name="dateTransaction"
            value={formData.dateTransaction}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            className={`mt-1 p-2 block w-full border rounded ${
              errors.dateTransaction ? "border-red-500" : "border-gray-300"
            }`}
            required
          />
          {errors.dateTransaction && (
            <p className="mt-1 text-sm text-red-600">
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
                  {resultatConversion.montantConverti} {formData.deviseCible}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Marge appliquée:</p>
                <p className="font-semibold">
                  {resultatConversion.marge} {formData.deviseCible}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-600">Taux utilisé:</p>
                <p className="font-semibold">
                  1 {formData.deviseSource} = {resultatConversion.tauxUtilisé}{" "}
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
              "Créer la transaction"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AjouterTransaction;


// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import axios from "../../services/axiosConfig";
// import { ArrowLeftIcon } from "@heroicons/react/24/outline";
// import { getTokenData } from "../../utils/authUtils"; // Nouvelle utilitaire

// const AjouterTransaction = () => {
//   const [formData, setFormData] = useState({
//     montant: "",
//     deviseSource: "",
//     deviseCible: "",
//     dateTransaction: new Date().toISOString().split("T")[0],
//     utilisateurId: "", // Initialisé vide
//   });

//   const [devises, setDevises] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [resultatConversion, setResultatConversion] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Récupérer l'ID de l'utilisateur connecté
//     const userData = getTokenData();
//     if (userData && userData.id) {
//       setFormData(prev => ({ ...prev, utilisateurId: userData.id }));
//     }

//     const fetchDevises = async () => {
//       try {
//         const response = await axios.get("/devise/liste");
//         setDevises(response.data.devises || []);
//       } catch (error) {
//         console.error("Erreur lors du chargement des devises:", error);
//         toast.error("Erreur lors du chargement des devises");
//       }
//     };

//     fetchDevises();
//   }, []);

//   // ... (le reste du code reste inchangé jusqu'à handleSubmit)

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) {
//       toast.error("Veuillez corriger les erreurs dans le formulaire");
//       return;
//     }

//     // Vérification finale de l'utilisateur
//     if (!formData.utilisateurId) {
//       toast.error("Erreur d'authentification - Veuillez vous reconnecter");
//       return;
//     }

//     setLoading(true);
//     setErrors({});

//     try {
//       const response = await axios.post("/transaction/ajouter", {
//         ...formData,
//         montant: parseFloat(formData.montant),
//       });

//       toast.success("Transaction créée avec succès !");
//       setResultatConversion({
//         montantConverti: response.data.montantConverti,
//         marge: response.data.marge,
//         tauxUtilisé: response.data.tauxUtilisé,
//       });

//       navigate("/transactions");
//     } catch (error) {
//       // ... (gestion des erreurs inchangée)
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ... (le reste du code reste inchangé)
// };

// export default AjouterTransaction;
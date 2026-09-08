import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import Spinner from "../../components/Spinner";

const ModifierUtilisateur = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    motDePasse: "",
    confirmationMotDePasse: "",
    role: "Client" // Valeur par défaut
  });

  // Rôles disponibles
  const rolesDisponibles = ['Administrateur', 'Caisseur', 'Client'];

  // Charger les données de l'utilisateur à modifier
  useEffect(() => {
    const fetchUtilisateur = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/utilisateur/afficherParId/${id}`);
        const utilisateur = response.data.utilisateur;
        setFormData({
          nom: utilisateur.nom,
          email: utilisateur.email,
          motDePasse: "",
          confirmationMotDePasse: "",
          role: utilisateur.role
        });
      } catch (error) {
        console.error("Erreur lors du chargement de l'utilisateur:", error);
        toast.error("Impossible de charger les données de l'utilisateur");
        navigate("/utilisateurs");
      } finally {
        setLoading(false);
      }
    };

    fetchUtilisateur();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   // Validation
  //   if (formData.motDePasse && formData.motDePasse !== formData.confirmationMotDePasse) {
  //     toast.error("Les mots de passe ne correspondent pas");
  //     setLoading(false);
  //     return;
  //   }

  //   if (formData.motDePasse && formData.motDePasse.length < 6) {
  //     toast.error("Le mot de passe doit contenir au moins 6 caractères");
  //     setLoading(false);
  //     return;
  //   }

  //   try {
  //     // Ne pas envoyer la confirmation si le mot de passe n'est pas modifié
  //     const dataToSend = { ...formData };
  //     if (!dataToSend.motDePasse) {
  //       delete dataToSend.motDePasse;
  //       delete dataToSend.confirmationMotDePasse;
  //     } else {
  //       delete dataToSend.confirmationMotDePasse;
  //     }

  //     const response = await axios.put(`/utilisateur/modifier/${id}`, dataToSend, {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem('token')}`
  //       }
  //     });
      
  //     toast.success(response.data.message);
  //     navigate("/utilisateurs");
  //   } catch (error) {
  //     console.error("Erreur lors de la modification de l'utilisateur:", error);
  //     const errorMessage = error.response?.data?.error || "Une erreur est survenue lors de la modification";
  //     toast.error(errorMessage);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validation seulement si un nouveau mot de passe est fourni
    if (formData.motDePasse) {
      if (formData.motDePasse !== formData.confirmationMotDePasse) {
        toast.error("Les mots de passe ne correspondent pas");
        setLoading(false);
        return;
      }

      if (formData.motDePasse.length < 6) {
        toast.error("Le mot de passe doit contenir au moins 6 caractères");
        setLoading(false);
        return;
      }
    }

    try {
      // Préparer les données à envoyer
      const dataToSend = {
        nom: formData.nom,
        email: formData.email,
        role: formData.role,
      };

      // Ajouter le mot de passe seulement s'il a été modifié
      if (formData.motDePasse) {
        dataToSend.motDePasse = formData.motDePasse;
      }

      const response = await axios.put(
        `/utilisateur/modifier/${id}`,
        dataToSend,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success(response.data.message);
      navigate("/utilisateurs");
    } catch (error) {
      console.error("Erreur lors de la modification de l'utilisateur:", error);
      const errorMessage =
        error.response?.data?.error ||
        "Une erreur est survenue lors de la modification";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !formData.email) {
    return <Spinner />;
  }

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Modifier l'utilisateur
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
      >
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="nom"
          >
            Nom complet <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ex: Jean Dupont"
            required
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="email"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ex: jean.dupont@example.com"
            required
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="role"
          >
            Rôle <span className="text-red-500">*</span>
          </label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          >
            {rolesDisponibles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="motDePasse">
            Nouveau mot de passe
          </label>
          <input
            type="password"
            id="motDePasse"
            name="motDePasse"
            value={formData.motDePasse}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Laissez vide pour ne pas modifier"
            minLength="6"
          />
          <p className="text-xs text-gray-500 mt-1">Minimum 6 caractères</p>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmationMotDePasse">
            Confirmation du nouveau mot de passe
          </label>
          <input
            type="password"
            id="confirmationMotDePasse"
            name="confirmationMotDePasse"
            value={formData.confirmationMotDePasse}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Laissez vide pour ne pas modifier"
            minLength="6"
          />
        </div> */}

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="motDePasse"
          >
            Nouveau mot de passe
          </label>
          <input
            type="password"
            id="motDePasse"
            name="motDePasse"
            value={formData.motDePasse}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Laissez vide pour conserver l'actuel"
            minLength="6"
          />
          <p className="text-xs text-gray-500 mt-1">
            Minimum 6 caractères (laissez vide pour ne pas modifier)
          </p>
        </div>

        <div className="mb-6">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="confirmationMotDePasse"
          >
            Confirmation du nouveau mot de passe
          </label>
          <input
            type="password"
            id="confirmationMotDePasse"
            name="confirmationMotDePasse"
            value={formData.confirmationMotDePasse}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Laissez vide pour conserver l'actuel"
            minLength="6"
            disabled={!formData.motDePasse} // Désactive si aucun nouveau mot de passe
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/utilisateurs")}
            className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            disabled={loading}
          >
            Annuler
          </button>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            disabled={loading}
          >
            {loading ? (
              <Spinner size="small" />
            ) : (
              "Enregistrer les modifications"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ModifierUtilisateur;
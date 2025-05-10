import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";
import Spinner from "../../components/Spinner";

const ModifierDevise = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    codeISO: "",
    nom: "",
    symbole: "",
    paysOuzone: ""
  });

  // Charger les données de la devise à modifier
  useEffect(() => {
    const fetchDevise = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/devise/afficherParId/${id}`);
        const devise = response.data.devise;
        setFormData({
          codeISO: devise.codeISO,
          nom: devise.nom,
          symbole: devise.symbole || "",
          paysOuzone: devise.paysOuzone
        });
      } catch (error) {
        console.error("Erreur lors du chargement de la devise:", error);
        toast.error("Impossible de charger les données de la devise");
        navigate("/devises");
      } finally {
        setLoading(false);
      }
    };

    fetchDevise();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validation simple
    if (!formData.codeISO || !formData.nom || !formData.paysOuzone) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.put(`/devise/modifier/${id}`, formData);
      toast.success(response.data.message);
      navigate("/devises");
    } catch (error) {
      console.error("Erreur lors de la modification de la devise:", error);
      const errorMessage = error.response?.data?.error || "Une erreur est survenue lors de la modification";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !formData.codeISO) {
    return <Spinner />;
  }

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Modifier la devise</h1>
      
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="codeISO">
            Code ISO <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="codeISO"
            name="codeISO"
            value={formData.codeISO}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ex: USD, EUR, XOF"
            maxLength="3"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nom">
            Nom de la devise <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ex: Dollar américain, Franc CFA"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="symbole">
            Symbole
          </label>
          <input
            type="text"
            id="symbole"
            name="symbole"
            value={formData.symbole}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ex: $, €, CFA"
            maxLength="5"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="paysOuzone">
            Pays ou zone monétaire <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="paysOuzone"
            name="paysOuzone"
            value={formData.paysOuzone}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Ex: États-Unis, Zone Euro, Afrique de l'Ouest"
            required
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/devises")}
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
            {loading ? <Spinner size="small" /> : "Enregistrer les modifications"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ModifierDevise;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../services/axiosConfig";

const AjouterDevise = () => {
  const [formData, setFormData] = useState({
    codeISO: "",
    nom: "",
    symbole: "",
    paysOuZone: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("/devise/ajouter", formData);
      toast.success("Devise ajoutée avec succès !");
      navigate("/devises");
    } catch (error) {
      console.error("Erreur lors de l'ajout de la devise :", error);
      toast.error("Erreur lors de l'ajout de la devise");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Ajouter une Devise
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Code ISO
          </label>
          <input
            type="text"
            name="codeISO"
            value={formData.codeISO}
            onChange={handleChange}
            className="mt-1 p-2 block w-full border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Nom</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className="mt-1 p-2 block w-full border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Symbole
          </label>
          <input
            type="text"
            name="symbole"
            value={formData.symbole}
            onChange={handleChange}
            className="mt-1 p-2 block w-full border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Pays ou Zone
          </label>
          <input
            type="text"
            name="paysOuZone"
            value={formData.paysOuZone}
            onChange={handleChange}
            className="mt-1 p-2 block w-full border rounded"
            required
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            {loading ? "Ajout en cours..." : "Ajouter"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AjouterDevise;

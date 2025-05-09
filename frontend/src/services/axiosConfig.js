import axios from "axios";
import { toast } from "react-toastify";

// Création d'une instance axios avec une configuration de base
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:2000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur pour les requêtes
instance.interceptors.request.use(
  (config) => {
    // Vous pouvez ajouter un token d'authentification ici si nécessaire
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses
instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Gestion des erreurs
    if (error.response) {
      // Erreurs venant du serveur
      switch (error.response.status) {
        case 401:
          toast.error("Non autorisé - Veuillez vous reconnecter");
          // Redirection vers la page de login si nécessaire
          break;
        case 403:
          toast.error("Accès refusé");
          break;
        case 404:
          toast.error("Ressource non trouvée");
          break;
        case 500:
          toast.error("Erreur serveur - Veuillez réessayer plus tard");
          break;
        default:
          toast.error(
            error.response.data.message ||
              "Une erreur est survenue lors de la requête"
          );
      }
    } else if (error.request) {
      // La requête a été faite mais aucune réponse n'a été reçue
      toast.error("Pas de réponse du serveur - Vérifiez votre connexion");
    } else {
      // Une erreur s'est produite lors de la configuration de la requête
      toast.error("Erreur de configuration de la requête");
    }

    return Promise.reject(error);
  }
);

export default instance;

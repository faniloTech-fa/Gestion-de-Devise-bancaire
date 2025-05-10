// import axios from "axios";
// import { toast } from "react-toastify";

// // Création d'une instance axios avec une configuration de base
// const instance = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:2000",
//   timeout: 10000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Intercepteur pour les requêtes
// instance.interceptors.request.use(
//   (config) => {
//     // Vous pouvez ajouter un token d'authentification ici si nécessaire
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Intercepteur pour les réponses
// instance.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     // Gestion des erreurs
//     if (error.response) {
//       // Erreurs venant du serveur
//       switch (error.response.status) {
//         case 401:
//           toast.error("Non autorisé - Veuillez vous reconnecter");
//           // Redirection vers la page de login si nécessaire
//           break;
//         case 403:
//           toast.error("Accès refusé");
//           break;
//         case 404:
//           toast.error("Ressource non trouvée");
//           break;
//         case 500:
//           toast.error("Erreur serveur - Veuillez réessayer plus tard");
//           break;
//         default:
//           toast.error(
//             error.response.data.message ||
//               "Une erreur est survenue lors de la requête"
//           );
//       }
//     } else if (error.request) {
//       // La requête a été faite mais aucune réponse n'a été reçue
//       toast.error("Pas de réponse du serveur - Vérifiez votre connexion");
//     } else {
//       // Une erreur s'est produite lors de la configuration de la requête
//       toast.error("Erreur de configuration de la requête");
//     }

//     return Promise.reject(error);
//   }
// );

// export default instance;

import axios from "axios";
import { toast } from "react-toastify";
import { clearAuthData, getToken } from "../routes/authUtils"; // Nous allons créer ce fichier
import { logout } from "./authService"; // Service pour gérer la déconnexion

// Configuration de base axios
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:2000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur de requête
instance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur de réponse amélioré
instance.interceptors.response.use(
  (response) => {
    // Gestion des réponses réussies
    if (response.data?.message) {
      toast.success(response.data.message, { autoClose: 3000 });
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // Gestion des erreurs réseau
    if (!error.response) {
      toast.error("Problème de connexion au serveur", {
        toastId: "network-error",
      });
      return Promise.reject(error);
    }

    const { status, data } = error.response;

    // Gestion spécifique des erreurs 401 (Non autorisé)
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Tentative de renouvellement du token si vous implémentez un refresh token
        // const newToken = await refreshToken();
        // localStorage.setItem("token", newToken);
        // originalRequest.headers.Authorization = `Bearer ${newToken}`;
        // return instance(originalRequest);
        
        // Sinon, déconnecter l'utilisateur
        await logout();
        clearAuthData();
        toast.error("Session expirée. Veuillez vous reconnecter", {
          toastId: "session-expired",
        });
        window.location.href = "/login"; // Redirection forcée
        return Promise.reject(error);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    // Gestion des autres erreurs
    const errorMessages = {
      400: data.message || "Requête incorrecte",
      403: "Accès refusé - Vous n'avez pas les permissions nécessaires",
      404: "Ressource non trouvée",
      500: "Erreur serveur - Veuillez réessayer plus tard",
    };

    const message = errorMessages[status] || 
                   data.message || 
                   "Une erreur est survenue lors de la requête";

    if (status !== 401) { // On évite de dupliquer le message pour les 401
      toast.error(message, {
        toastId: `error-${status}`,
        autoClose: 5000,
      });
    }

    return Promise.reject(error);
  }
);

export default instance;
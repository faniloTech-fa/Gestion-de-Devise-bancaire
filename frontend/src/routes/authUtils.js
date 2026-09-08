/**
 * Récupère le token JWT depuis le localStorage
 * @returns {string|null} Le token JWT ou null si absent
 */
export const getToken = () => localStorage.getItem("token");

/**
 * Vérifie si l'utilisateur est authentifié
 * @returns {boolean} True si un token est présent, false sinon
 */
export const isAuthenticated = () => !!getToken();

/**
 * Stocke les données d'authentification dans le localStorage
 * @param {string} token - Le token JWT
 * @param {string} role - Le rôle de l'utilisateur
 */
export const setAuthData = (token, role) => {
  localStorage.setItem("token", token);
  localStorage.setItem("userRole", role);
  localStorage.setItem("userData", JSON.stringify(getTokenData(token)));
};

/**
 * Supprime les données d'authentification du localStorage
 */
export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
  localStorage.removeItem("userData");
};

/**
 * Récupère les données décodées du token JWT
 * @param {string} [token] - Token JWT (optionnel, utilise getToken() si non fourni)
 * @returns {object|null} Les données décodées ou null en cas d'erreur
 */
export const getTokenData = (token) => {
  const jwtToken = token || getToken();
  if (!jwtToken) return null;

  try {
    const payload = jwtToken.split('.')[1];
    const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const parsedPayload = JSON.parse(decodedPayload);

    // Standardisation des données utilisateur
    return {
      id: parsedPayload.id || parsedPayload.userId,
      role: parsedPayload.role,
      email: parsedPayload.email,
      nom: parsedPayload.nom,
      prenom: parsedPayload.prenom,
      // Ajoutez d'autres propriétés nécessaires
      ...parsedPayload
    };
  } catch (error) {
    console.error("Erreur de décodage du token:", error);
    clearAuthData(); // Nettoyage en cas de token invalide
    return null;
  }
};

/**
 * Récupère le rôle de l'utilisateur
 * @returns {string|null} Le rôle de l'utilisateur ou null si non authentifié
 */
export const getUserRole = () => {
  const tokenData = getTokenData();
  return tokenData?.role || localStorage.getItem("userRole");
};

/**
 * Vérifie si l'utilisateur a un rôle spécifique
 * @param {string} role - Le rôle à vérifier
 * @returns {boolean} True si l'utilisateur a le rôle, false sinon
 */
export const hasRole = (role) => {
  const userRole = getUserRole();
  return userRole === role;
};

/**
 * Vérifie si l'utilisateur a un des rôles spécifiés
 * @param {string[]} roles - Les rôles à vérifier
 * @returns {boolean} True si l'utilisateur a un des rôles
 */
export const hasAnyRole = (roles) => {
  const userRole = getUserRole();
  return roles.includes(userRole);
};

// Fonctions utilitaires supplémentaires
export const getUserId = () => {
  const tokenData = getTokenData();
  return tokenData?.id;
};

export const getUserEmail = () => {
  const tokenData = getTokenData();
  return tokenData?.email;
};

export const getFullName = () => {
  const tokenData = getTokenData();
  return tokenData ? `${tokenData.prenom} ${tokenData.nom}` : null;
};
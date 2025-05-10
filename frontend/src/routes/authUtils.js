// // utils/authUtils.js
// export const getToken = () => localStorage.getItem("token");
// export const getUserRole = () => localStorage.getItem("userRole");
// export const isAuthenticated = () => !!getToken();

// export const setAuthData = (token, role) => {
//   localStorage.setItem("token", token);
//   if (role) localStorage.setItem("userRole", role);
// };

// export const clearAuthData = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("userRole");
// };

// utils/authUtils.js
export const getToken = () => localStorage.getItem("token");
export const getUserRole = () => localStorage.getItem("userRole");
export const isAuthenticated = () => !!getToken();

export const setAuthData = (token, role) => {
  localStorage.setItem("token", token);
  if (role) localStorage.setItem("userRole", role);
};

export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
};

// Ajoutez cette nouvelle fonction
export const getTokenData = () => {
  const token = getToken();
  if (!token) return null;

  try {
    // Décoder le payload du token JWT
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Erreur de décodage du token:", error);
    return null;
  }
};
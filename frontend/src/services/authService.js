// services/authService.js
import axios from "./axiosConfig";
import { setAuthData, clearAuthData } from "../routes/authUtils";

export const login = async (email, password) => {
  try {
    const response = await axios.post("/utilisateur/login", {
      email,
      motDePasse: password,
    });
    
    setAuthData(response.data.token, response.data.role);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const logout = async () => {
  try {
    await axios.post("/utilisateur/logout");
    clearAuthData();
    return true;
  } catch (error) {
    clearAuthData(); // On déconnecte quand même même si le serveur échoue
    throw error;
  }
};

export const checkAuth = async () => {
  if (!isAuthenticated()) return false;
  
  try {
    await axios.get("/utilisateur/verify-token"); // Vous devrez créer cette route
    return true;
  } catch (error) {
    clearAuthData();
    return false;
  }
};
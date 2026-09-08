//Importation du module express
const express = require("express");
const router = express.Router();

//Importation du controller 
const utilisateurController = require("../controllers/utilisateurController");
const verifierToken = require("../middlewares/verifierToken");
const verifierRole = require("../middlewares/verifierRole");

router.get("/liste", utilisateurController.getUtilisateur);
router.post("/ajouter", utilisateurController.createUtilisateur);
router.get("/rechercher", utilisateurController.searchUtilisateurs);
router.get("/afficherParId/:id", utilisateurController.getUtilisateurById);
router.delete("/supprimer/:id", verifierToken, verifierRole("Administrateur"), utilisateurController.supprimerUtilisateur);
router.put("/modifier/:id", verifierToken, verifierRole("Administrateur"), utilisateurController.updateUtilisateur);
router.post("/login",utilisateurController.login);  // POST /login pour se connecter
router.post("/logout", utilisateurController.logout); // POST /logout pour se déconnecter
// Dans vos routes utilisateur
router.get("/:id", verifierToken, utilisateurController.getUtilisateurByIdName);

//Exporter les routes
module.exports = router;
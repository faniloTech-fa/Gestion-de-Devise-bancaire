//Importation du module express
const express = require("express");
const router = express.Router();

//Importation du controller 
const utilisateurController = require("../controllers/utilisateurController");
const verifierToken = require("../middlewares/verifierToken");
const verifierRole = require("../middlewares/verifierRole");

router.get("/liste", utilisateurController.getUtilisateur);
router.post("/ajouter", utilisateurController.createUtilisateur);
router.delete("/supprimer/:id", verifierToken, verifierRole("Administrateur"), utilisateurController.supprimerUtilisateur);
router.post("/login",utilisateurController.login);  // POST /login pour se connecter


//Exporter les routes
module.exports = router;
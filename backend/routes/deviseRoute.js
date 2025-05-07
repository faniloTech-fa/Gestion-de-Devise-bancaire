//Importation du module express
const express = require("express");
const router = express.Router();

//Importation du controller 
const deviseController = require("../controllers/deviseController");

router.get("/liste", deviseController.getDevise);
router.post("/ajouter" , deviseController.ajouterDevise);
router.post("/ajouterParAPI", deviseController.ajouterDevisesDepuisAPI);
router.put("/modifier/:id" , deviseController.modifierDevise);
router.delete("/supprimer/:id" , deviseController.supprimerDevise);
router.get("/rechercher", deviseController.rechercherDevise);
router.get("/afficherParId/:id", deviseController.getDeviseParId);
router.get("/afficherParPays/:pays", deviseController.getDeviseParPays);

//Exporter les routes
module.exports = router;
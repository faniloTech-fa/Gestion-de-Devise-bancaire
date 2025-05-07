//Importation du module express
const express = require("express");
const router = express.Router();

//Importation du controller 
const tauxController = require("../controllers/tauxController");

router.get("/liste", tauxController.getTaux);
router.post("/ajouter/:deviseId", tauxController.ajouterTaux);
router.post("/ajouterParAPI", tauxController.ajouterTauxDepuisAPI);
router.put("/modifier/:id",tauxController.modifierTaux);
router.delete("/supprimer/:id",tauxController.supprimerTaux);
router.get("/rechercher", tauxController.rechercherTauxParDate);
router.get("/afficherTauxParId/:id", tauxController.getTauxParId);
router.get("/afficherTauxParDevise/:deviseId",tauxController.getTauxParDevise);

//Exporter les routes
module.exports = router;
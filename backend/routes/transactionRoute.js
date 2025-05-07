//Importation du module express
const express = require("express");
const router = express.Router();

//Importation du controller 
const transactionController = require("../controllers/transcationController");

router.get("/liste", transactionController.getAllTransactions);
router.post("/ajouter", transactionController.creerTransaction);
router.get("/affichageParId/:id", transactionController.getTransactionParId);
router.put("/modifier/:id", transactionController.mettreAJourTransaction);
router.get("/rechercheParDate", transactionController.chercherParDate);
router.get("/rechercheParUtilisateur/:utilisateurId", transactionController.chercherParUtilisateur);
router.get("/rechercheParDevise", transactionController.chercherParDevise);
router.get("/rechercheParPeriode", transactionController.chercherParPeriode);
router.get("/listeParUtilisateur/:utilisateurId", transactionController.listerTransactionsUtilisateur);
router.get("/montantParPeriode", transactionController.montantTotalParPeriode);
router.get("/montantParUtilisateur/:utilisateurId", transactionController.montantTotalParUtilisateur);
router.get("/nombreTransactionParDevise", transactionController.nombreTransactionsParDevise);
router.get("/beneficePeriode", transactionController.beneficesParPeriode);
router.get("/pertePeriode", transactionController.pertesParPeriode);
router.get("/exporterExcel", transactionController.exporterTransactionsExcel);
router.get("/ExporterPDF", transactionController.exporterTransactionsPDF);


//Exporter les routes
module.exports = router;
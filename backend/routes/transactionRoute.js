//Importation du module express
const express = require("express");
const router = express.Router();

//Importation du controller 
const transactionController = require("../controllers/transcationController");
const verifierToken = require("../middlewares/verifierToken");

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
router.get("/nombreTransactionParDeviseUtilisateur",verifierToken,transactionController.nombreTransactionsParDeviseUtilisateur);
// Route pour récupérer les transactions de l'utilisateur connecté
router.get(
  "/mes-transactions",
  verifierToken,
  transactionController.listerTransactionsUtilisateurConnecte
);
router.get(
  "/mes-transactions/excel",
  verifierToken,
  transactionController.exporterTransactionsExcelClient
);
router.get(
  "/mes-transactions/pdf",
  verifierToken,
  transactionController.exporterMesTransactionsPDFclient
);

// Route pour récupérer le nombre total des transactions
router.get("/totalNombre", transactionController.totalNombreTransactions);

//Exporter les routes
module.exports = router;
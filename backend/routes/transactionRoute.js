//Importation du module express
const express = require("express");
const router = express.Router();

//Importation du controller 
const transactionController = require("../controllers/transcationController");

router.get("/liste", transactionController.getAllTransactions);



//Exporter les routes
module.exports = router;
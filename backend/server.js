//Importation des modules 
const express = require("express");
const cors = require("cors");
const app = express();

//Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // ou le port de votre frontend Vite
    credentials: true,
  })
);
app.use(express.json());

//Importation des routes 
const deviseRoute = require("./routes/deviseRoute");
const tauxRoute = require("./routes/tauxRoute");
const transactionRoute = require("./routes/transactionRoute");
const utilsateurRoute = require("./routes/utilisateurRoute");
const bodyParser = require("body-parser");
const { ajouterDevisesDepuisAPI } = require("./controllers/deviseController");
const { ajouterTauxDepuisAPI } = require("./controllers/tauxController");

// Middleware pour traiter le corps de la requête
app.use(bodyParser.json());

//Utilisation des routes 
app.use("/devise/", deviseRoute);
app.use("/taux/", tauxRoute);
app.use("/transaction/", transactionRoute);
app.use("/utilisateur/", utilsateurRoute);


ajouterDevisesDepuisAPI({ body: {} }, {
  status: () => ({ json: console.log }),
}); // appel simulé sans requête HTTP

ajouterTauxDepuisAPI(); // nouvelle fonction pour les taux

//Demmarage de l'application 
const PORT = 2000 ;
app.listen(PORT, () => {
    console.info(`Serveur demarrer sur http://localhost:${PORT}/`);
});
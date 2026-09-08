const express = require("express");
const cors = require("cors");
const db = require("./base/baseDevice");
const deviseRoute = require("./routes/deviseRoute");
const tauxRoute = require("./routes/tauxRoute");
const transactionRoute = require("./routes/transactionRoute");
const utilisateurRoute = require("./routes/utilisateurRoute");
const { ajouterDevisesDepuisAPI } = require("./controllers/deviseController");
const { ajouterTauxDepuisAPI } = require("./controllers/tauxController");

const app = express();
const PORT = process.env.PORT || 2000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.use("/devise/", deviseRoute);
app.use("/taux/", tauxRoute);
app.use("/transaction/", transactionRoute);
app.use("/utilisateur/", utilisateurRoute);

const reponseInitialisation = {
  status: (statusCode) => ({
    json: (payload) => {
      const message = payload.message || payload.error || "Operation terminee";
      console.info(`Initialisation (${statusCode}) : ${message}`);
    },
  }),
};

const initialiserDonnees = async () => {
  await ajouterDevisesDepuisAPI({ body: {} }, reponseInitialisation);
  await ajouterTauxDepuisAPI();
};

const demarrerServeur = async () => {
  app.listen(PORT, () => {
    console.info(`Serveur demarre sur http://localhost:${PORT}/`);
  });

  try {
    await db.verifierConnexion();
    console.info(
      `Connexion a la base de donnees reussie (${db.configuration.host}:${db.configuration.port}/${db.configuration.database}).`
    );
    await initialiserDonnees();
  } catch (erreur) {
    console.error("Erreur de connexion a la base de donnees !", erreur.message);
    console.error(
      "Verifiez que MySQL est demarre et que la base 'devisedb' est importee depuis devisedb.sql."
    );
  }
};

demarrerServeur();

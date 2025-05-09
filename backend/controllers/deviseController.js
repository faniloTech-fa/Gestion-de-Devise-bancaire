//Importation de la base de donnée 
const db = require("../base/baseDevice");
const axios = require("axios");

//Récuperer les dévises
const getDevise = (requette,reponse) => {
    const slq = "SELECT * FROM devise";

    db.query(slq,(erreur,resultat) => {
        if(erreur){
            console.error("Erreur de récuperation des devises",erreur);
            reponse.status(500).json({error : "Erreur Serveur"});
        }
        reponse.status(200).json({ devises : resultat })
    });
};


//Ajouter les devises depuis l'API
const ajouterDevisesDepuisAPI = async (req, res) => {
  const apiKey = "86E46058F8A835CCCCBE91FE";
  const url = `https://v6.exchangerate-api.com/v6/${apiKey}/codes`;

  try {
    const response = await axios.get(url);
    const devises = response.data.supported_codes; // [["USD", "United States Dollar"], ["EUR", "Euro"], ...]

    let insertCount = 0;

    for (const [codeISO, nom] of devises) {
      // Vérifier si la devise existe déjà
      const checkSQL = "SELECT * FROM devise WHERE codeISO = ?";
      const [rows] = await db.promise().query(checkSQL, [codeISO]);

      if (rows.length === 0) {
        const symbole = codeISO; // Par défaut, le symbole = codeISO (tu pourras mettre à jour plus tard)
        const paysOuzone = ""; // Tu peux laisser vide ou ajouter manuellement après

        const sqlInsert =
          "INSERT INTO devise (codeISO, nom, symbole, paysOuzone) VALUES (?, ?, ?, ?)";
        await db
          .promise()
          .query(sqlInsert, [codeISO, nom, symbole, paysOuzone]);
        insertCount++;
      }
    }

    res.status(201).json({
      message: `${insertCount} devises ajoutées depuis l'API.`,
    });
  } catch (error) {
    console.error("Erreur lors de l'ajout des devises depuis l'API :", error);
    res.status(500).json({
      error: "Impossible de récupérer les devises depuis l'API.",
    });
  }
};


//Ajouter les devises 
const ajouterDevise = (requette, reponse) => {
    const { codeISO, nom, symbole, paysOuzone } = requette.body;

    // Vérification de l'unicité du codeISO
    const checkSQL = "SELECT * FROM devise WHERE codeISO = ?";
    db.query(checkSQL, [codeISO], (checkErreur, resultats) => {
        if (checkErreur) {
            console.error("Erreur lors de la vérification du codeISO", checkErreur);
            return reponse.status(500).json({ error: "Erreur serveur" });
        }

        if (resultats.length > 0) {
            return reponse.status(400).json({ error: "Le code ISO existe déjà." });
        }

        // Insertion de la devise
        const sql = "INSERT INTO devise (codeISO, nom, symbole, paysOuzone) VALUES (?, ?, ?, ?)";
        db.query(sql, [codeISO, nom, symbole, paysOuzone], (erreur, resultat) => {
            if (erreur) {
                console.error("Erreur lors de l'enregistrement du devise !", erreur);
                return reponse.status(500).json({ error: "Erreur au serveur" });
            }
            reponse.status(201).json({ message: "Devise ajoutée avec succès !", id: resultat.insertId });
        });
    });
};


//Modification du dévise 
const modifierDevise = (requette,reponse) => {
    const {id} = requette.params ; 
    const {codeISO,nom,symbole,paysOuzone} = requette.body;
    const sql = "UPDATE devise SET codeISO = ? , nom = ? ,symbole = ? , paysOuzone = ? WHERE id = ?";

    db.query(sql,[codeISO,nom,symbole,paysOuzone,id],(erreur,resultat) => {
        if(erreur){
            console.error("Erreur lors du modification du devis !",erreur);
            return reponse.status(500).json({error : "Erreur au server"});
        }
        reponse.status(200).json({message : "Devise Modifier avec succée ! ",id:resultat.insertId});
    });
};

//suppresion du devise
const supprimerDevise = (requette,reponse) => {
    const {id} = requette.params ;
    const sql = "DELETE FROM devise WHERE id = ?";

    db.query(sql,[id],(erreur,resultat) => {
        if(erreur){
            console.error("Erreur lors du suppresion du devis !", erreur);
            return reponse.status(500).json({ error: "Erreur au server" });
        }
        reponse.status(200).json({message : "Devise supprimé avec succée ! "});
    });
};

//Ampina ny fonctionnaliter hafa 

//Recherche de devise par nom ou codeISO
const rechercherDevise = (requette, reponse) => {
  const { recherche } = requette.query;
  const sql = "SELECT * FROM devise WHERE nom LIKE ? OR codeISO LIKE ?";

  db.query(sql, [`%${recherche}%`, `%${recherche}%`], (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la recherche", erreur);
      return reponse.status(500).json({ error: "Erreur serveur" });
    }
    reponse.status(200).json({ devises: resultat });
  });
};

//Récuperer une devise par son id
const getDeviseParId = (requette, reponse) => {
  const { id } = requette.params;
  const sql = "SELECT * FROM devise WHERE id = ?";

  db.query(sql, [id], (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la récupération de la devise", erreur);
      return reponse.status(500).json({ error: "Erreur serveur" });
    }
    if (resultat.length === 0) {
      return reponse.status(404).json({ message: "Devise non trouvée" });
    }
    reponse.status(200).json({ devise: resultat[0] });
  });
};

//Récuperer les dévises par pays
const getDeviseParPays = (requette,reponse) => {
    const {pays} = requette.params;
    const sql = "SELECT * FROM devise WHERE paysOuzone = ?";

    db.query(sql,[pays],(erreur,resultat) => {
        if(erreur){
            console.error("Erreur de récuperation des devises",erreur);
            reponse.status(500).json({error : "Erreur Serveur"});
        }
        reponse.status(200).json({ devises : resultat })
    });
}
//Exportation 
module.exports = {
  getDevise,
  ajouterDevise,
  modifierDevise,
  supprimerDevise,
  rechercherDevise,
  getDeviseParId,
  getDeviseParPays,
  ajouterDevisesDepuisAPI,
};
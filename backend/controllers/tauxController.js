//Importation de la base de donnée
const db = require("../base/baseDevice");
const axios = require("axios");

//Récuperer les taux 
const getTaux = (requette, reponse) => {
  const slq = "SELECT * FROM taux";

  db.query(slq, (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur de récuperation des taux", erreur);
      reponse.status(500).json({ error: "Erreur Serveur" });
    }
    reponse.status(200).json({ taux: resultat });
  });
};

// Fonction pour ajouter automatiquement les taux
const ajouterTauxDepuisAPI = async () => {
  try {
    const apiKey = "86E46058F8A835CCCCBE91FE"; // ← adapte ici
    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`; // base = USD
    const response = await axios.get(url);

    const dateChange = new Date().toISOString().split("T")[0]; // format YYYY-MM-DD
    const tauxs = response.data.conversion_rates;

    const [devises] = await db.promise().query("SELECT * FROM devise");
    
    for (const devise of devises) {
      const codeISO = devise.codeISO;
      const taux = tauxs[codeISO];

      if (taux) {
        const deviseId = devise.id;

        // Vérifie si le taux existe déjà
        const [rows] = await db
          .promise()
          .query("SELECT * FROM taux WHERE dateChange = ? AND deviseId = ?", [
            dateChange,
            deviseId,
          ]);
        
        

        if (rows.length === 0) {
          // Insertion du taux (ex: tauxAchat = taux - 0.05, tauxVente = taux + 0.05)
          const tauxAchat = taux - 0.05;
          const tauxVente = taux + 0.05;

          await db
            .promise()
            .query(
              "INSERT INTO taux (dateChange, tauxAchat, tauxVente, deviseId,nom) VALUES (?, ?, ?, ?, ?)",
              [dateChange, tauxAchat, tauxVente, deviseId,codeISO]
            );

          console.log(`➕ Taux ajouté pour ${codeISO}`);
        } else {
          console.log(`ℹ️ Taux déjà existant pour ${codeISO}`);
        }
      }
    }
  } catch (err) {
    console.error("❌ Erreur lors de l'ajout des taux :", err.message);
  }
};

//Ajouter les taux (avec vérification de doublon)
const ajouterTaux = (requette, reponse) => {
    const { deviseId } = requette.params;
    const { dateChange, tauxAchat, tauxVente } = requette.body;

    // Vérification de doublon
    const sqlCheck = "SELECT * FROM taux WHERE dateChange = ? AND deviseId = ?";
    db.query(sqlCheck, [dateChange, deviseId], (errCheck, resultCheck) => {
        if (errCheck) {
            console.error("Erreur lors de la vérification de doublon !", errCheck);
            return reponse.status(500).json({ error: "Erreur serveur" });
        }

        if (resultCheck.length > 0) {
            return reponse.status(400).json({ error: "Un taux pour cette date et cette devise existe déjà." });
        }

        // Insertion du taux
        const sqlInsert = "INSERT INTO taux (dateChange, tauxAchat, tauxVente, deviseId) VALUES (?, ?, ?, ?)";
        db.query(sqlInsert, [dateChange, tauxAchat, tauxVente, deviseId], (erreur, resultat) => {
            if (erreur) {
                console.error("Erreur lors de l'enregistrement du taux !", erreur);
                return reponse.status(500).json({ error: "Erreur serveur" });
            }
            reponse.status(201).json({ message: "Taux ajouté avec succès !", id: resultat.insertId });
        });
    });
};

//Modification du taux de change 
const modifierTaux = (requette,reponse) => {
    const {id} = requette.params ; 
    const { dateChange, tauxAchat, tauxVente} = requette.body;
    const sqlDevise = "SELECT deviseId FROM taux WHERE id = ?";
    const sql ="UPDATE taux SET dateChange = ? , tauxAchat = ? ,tauxVente = ? , deviseId = ? WHERE id = ?";

    db.query(sqlDevise,[id],(erreur,resultat) => {
        if(erreur){
            console.error("Erreur lors de la récuperation de l'identifiant de devise !", erreur);
            return reponse.status(500).json({ error: "Erreur au server" });
        }

        if(resultat.length === 0) {
            console.error("Devise introvable !");
            return reponse.status(200).json({error : "Devise Introuvable"});
        }

        const deviseId = resultat[0].deviseId;
        db.query(sql,[dateChange,tauxAchat,tauxVente,deviseId,id],(erreur,resultat2)=> {
        if(erreur){
            console.error("Erreur lors du modification du taux de change !",erreur);
            return reponse.status(500).json({error : "Erreur au server"});
        }
        reponse.status(200).json({message : "taux de change modifier avec succée ! ",id:resultat2.insertId});          
        }); 
    });
};

//Suppresion du taux de change
const supprimerTaux = (requette, reponse) => {
  const { id } = requette.params;
  const sql = "DELETE FROM taux WHERE id = ?";

  db.query(sql, [id], (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la suppression du taux !", erreur);
      return reponse.status(500).json({ error: "Erreur serveur" });
    }

    if (resultat.affectedRows === 0) {
      return reponse.status(404).json({ error: "Taux non trouvé." });
    }

    reponse.status(200).json({ message: "Taux supprimé avec succès." });
  });
};

//Recherche de taux par date
const rechercherTauxParDate = (requette, reponse) => {
  const { date } = requette.query;
  const sql = "SELECT * FROM taux WHERE dateChange LIKE ?";

  db.query(sql, [`%${date}%`], (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la recherche !", erreur);
      return reponse.status(500).json({ error: "Erreur serveur" });
    }

    reponse.status(200).json({ taux: resultat });
  });
};

//Récuperer un taux par son id
const getTauxParId = (requette, reponse) => {
  const { id } = requette.params;
  const sql = "SELECT * FROM taux WHERE id = ?";

  db.query(sql, [id], (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la récupération du taux !", erreur);
      return reponse.status(500).json({ error: "Erreur serveur" });
    }

    if (resultat.length === 0) {
      return reponse.status(404).json({ error: "Taux non trouvé." });
    }

    reponse.status(200).json({ taux: resultat[0] });
  });
};

//Récuperer les taux par devise
const getTauxParDevise = (requette, reponse) => {
  const { deviseId } = requette.params;
  const sql = "SELECT * FROM taux WHERE deviseId = ? ORDER BY dateChange DESC";

  db.query(sql, [deviseId], (erreur, resultat) => {
    if (erreur) {
      console.error(
        "Erreur lors de la récupération des taux par devise !",
        erreur
      );
      return reponse.status(500).json({ error: "Erreur serveur" });
    }

    reponse.status(200).json({ taux: resultat });
  });
};


//Exportation
module.exports = {
  getTaux,
  ajouterTaux,
  modifierTaux,
  supprimerTaux,
  rechercherTauxParDate,
  getTauxParId,
  getTauxParDevise,
  ajouterTauxDepuisAPI,
};

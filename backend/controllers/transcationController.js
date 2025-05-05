//Importation de la base de donnée
const db = require("../base/baseDevice");

// Création d'une transaction
const creerTransaction = (requette, reponse) => {
  const {
    montant,
    deviseSource,
    deviseCible,
    dateTransaction,
    utilisateurId,
    tauxId,
    typeOperation, // "achat" ou "vente"
  } = requette.body;

  // Vérifie que le taux existe
  const sqlTaux = "SELECT tauxAchat, tauxVente FROM taux WHERE id = ?";
  db.query(sqlTaux, [tauxId], (erreurTaux, resultatTaux) => {
    if (erreurTaux) {
      console.error("Erreur lors de la récupération du taux !", erreurTaux);
      return reponse
        .status(500)
        .json({ error: "Erreur serveur lors de la vérification du taux." });
    }

    if (resultatTaux.length === 0) {
      return reponse.status(404).json({ error: "Taux non trouvé." });
    }

    const tauxAchat = resultatTaux[0].tauxAchat;
    const tauxVente = resultatTaux[0].tauxVente;

    const taux = typeOperation === "achat" ? tauxAchat : tauxVente;
    const montantConverti = montant * taux;

    const marge = (tauxVente - tauxAchat) * montant;

    const sqlInsert = `
      INSERT INTO transaction 
      (montant, deviseSource, deviseCible, montantConverti, dateTransaction, marge, utilisateurId, tauxId) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sqlInsert,
      [
        montant,
        deviseSource,
        deviseCible,
        montantConverti,
        dateTransaction,
        marge,
        utilisateurId,
        tauxId,
      ],
      (erreurInsert, resultatInsert) => {
        if (erreurInsert) {
          console.error(
            "Erreur lors de la création de la transaction !",
            erreurInsert
          );
          return reponse
            .status(500)
            .json({
              error: "Erreur serveur lors de la création de la transaction.",
            });
        }

        reponse.status(201).json({
          message: "Transaction créée avec succès.",
          transactionId: resultatInsert.insertId,
          montantConverti,
          marge: marge.toFixed(2),
          tauxUtilisé: taux,
        });
      }
    );
  });
};

// Récupération de toutes les transactions
const getAllTransactions = (requette, reponse) => {
  const sql = `
    SELECT 
      t.id,
      t.montant,
      ds.nom AS deviseSourceNom,
      dc.nom AS deviseCibleNom,
      t.montantConverti,
      t.dateTransaction,
      t.marge,
      u.nom AS utilisateurNom,
      taux.tauxAchat,
      taux.tauxVente
    FROM transaction t
    JOIN devise ds ON t.deviseSource = ds.id
    JOIN devise dc ON t.deviseCible = dc.id
    JOIN utilisateur u ON t.utilisateurId = u.id
    JOIN taux ON t.tauxId = taux.id
    ORDER BY t.dateTransaction DESC
  `;

  db.query(sql, (erreur, resultat) => {
    if (erreur) {
      console.error(
        "Erreur lors de la récupération des transactions !",
        erreur
      );
      return reponse
        .status(500)
        .json({
          error: "Erreur serveur lors de la récupération des transactions.",
        });
    }

    reponse.status(200).json(resultat);
  });
};

// Récupération d'une transaction par ID
const getTransactionParId = (requette, reponse) => {
  const { id } = requette.params;

  const sql = `
    SELECT 
      t.id,
      t.montant,
      ds.nom AS deviseSourceNom,
      dc.nom AS deviseCibleNom,
      t.montantConverti,
      t.dateTransaction,
      t.marge,
      u.nom AS utilisateurNom,
      taux.tauxAchat,
      taux.tauxVente
    FROM transaction t
    JOIN devise ds ON t.deviseSource = ds.id
    JOIN devise dc ON t.deviseCible = dc.id
    JOIN utilisateur u ON t.utilisateurId = u.id
    JOIN taux ON t.tauxId = taux.id
    WHERE t.id = ?
  `;

  db.query(sql, [id], (erreur, resultat) => {
    if (erreur) {
      console.error(
        "Erreur lors de la récupération de la transaction !",
        erreur
      );
      return reponse.status(500).json({ error: "Erreur serveur." });
    }

    if (resultat.length === 0) {
      return reponse.status(404).json({ error: "Transaction non trouvée." });
    }

    reponse.status(200).json(resultat[0]);
  });
};

//mettre à jour une transaction
const mettreAJourTransaction = (requette, reponse) => {
  const { id } = requette.params;
  const {
    montant,
    deviseSource,
    deviseCible,
    dateTransaction,
    tauxId,
    typeOperation,
  } = requette.body;

  const sqlTaux = "SELECT tauxAchat, tauxVente FROM taux WHERE id = ?";
  db.query(sqlTaux, [tauxId], (erreurTaux, resultatTaux) => {
    if (erreurTaux)
      return reponse
        .status(500)
        .json({ error: "Erreur serveur lors du taux." });
    if (resultatTaux.length === 0)
      return reponse.status(404).json({ error: "Taux non trouvé." });

    const taux =
      typeOperation === "achat"
        ? resultatTaux[0].tauxAchat
        : resultatTaux[0].tauxVente;
    const montantConverti = montant * taux;

    const sql = `
      UPDATE transaction 
      SET montant = ?, deviseSource = ?, deviseCible = ?, montantConverti = ?, dateTransaction = ?, tauxId = ?
      WHERE id = ?
    `;

    db.query(
      sql,
      [
        montant,
        deviseSource,
        deviseCible,
        montantConverti,
        dateTransaction,
        tauxId,
        id,
      ],
      (erreurMaj, resultatMaj) => {
        if (erreurMaj)
          return reponse
            .status(500)
            .json({ error: "Erreur lors de la mise à jour." });

        if (resultatMaj.affectedRows === 0) {
          return reponse
            .status(404)
            .json({ error: "Transaction non trouvée." });
        }

        reponse
          .status(200)
          .json({ message: "Transaction mise à jour avec succès." });
      }
    );
  });
};

//Recherche de transaction par date
const chercherParDate = (requette, reponse) => {
  const { date } = requette.query;
  const sql = "SELECT * FROM transaction WHERE dateTransaction = ?";
  db.query(sql, [date], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat);
  });
};

//Recherche de transaction par utilisateur
const chercherParUtilisateur = (requette, reponse) => {
  const { utilisateurId } = requette.params;
  const sql = "SELECT * FROM transaction WHERE utilisateurId = ?";
  db.query(sql, [utilisateurId], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat);
  });
};

//Recherche de transaction par devise
const chercherParDevise = (requette, reponse) => {
  const { devise } = requette.query;
  const sql = `
    SELECT * FROM transaction 
    WHERE deviseSource = ? OR deviseCible = ?
  `;
  db.query(sql, [devise, devise], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat);
  });
};

//Recherche de transaction par période
const chercherParPeriode = (requette, reponse) => {
  const { dateDebut, dateFin } = requette.query;
  const sql = `
    SELECT * FROM transaction 
    WHERE dateTransaction BETWEEN ? AND ?
  `;
  db.query(sql, [dateDebut, dateFin], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat);
  });
};

//Récuperer les transactions d'un utilisateur
const listerTransactionsUtilisateur = (requette, reponse) => {
  const { utilisateurId } = requette.params;

  const sql = `
    SELECT t.*, taux.tauxAchat, taux.tauxVente, u.nom AS nomUtilisateur
    FROM transaction t
    JOIN taux ON t.tauxId = taux.id
    JOIN utilisateur u ON t.utilisateurId = u.id
    WHERE t.utilisateurId = ?
    ORDER BY t.dateTransaction DESC
  `;

  db.query(sql, [utilisateurId], (erreur, resultat) => {
    if (erreur)
      return reponse
        .status(500)
        .json({ error: "Erreur lors de la récupération des transactions" });

    if (resultat.length === 0) {
      return reponse
        .status(404)
        .json({ message: "Aucune transaction trouvée pour cet utilisateur." });
    }

    reponse.status(200).json(resultat);
  });
};

//Récuperer le montant total par période
const montantTotalParPeriode = (requette, reponse) => {
  const { dateDebut, dateFin } = requette.query;

  const sql = `
    SELECT SUM(montantConverti) AS totalMontant
    FROM transaction
    WHERE dateTransaction BETWEEN ? AND ?
  `;

  db.query(sql, [dateDebut, dateFin], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat[0]);
  });
};

//Récuperer le montant total des benefices par période
const beneficesParPeriode = (requette, reponse) => {
  const { dateDebut, dateFin } = requette.query;

  const sql = `
    SELECT SUM(montant * marge) AS totalBenefices
    FROM transaction
    WHERE dateTransaction BETWEEN ? AND ?
  `;

  db.query(sql, [dateDebut, dateFin], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat[0]);
  });
};

//Récuperer le montant total des pertes par période
const pertesParPeriode = (requette, reponse) => {
  const { dateDebut, dateFin } = requette.query;

  const sql = `
    SELECT SUM(montant * -marge) AS totalPertes
    FROM transaction
    WHERE dateTransaction BETWEEN ? AND ?
  `;

  db.query(sql, [dateDebut, dateFin], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat[0]);
  });
};
//Récuperer le montant total des transactions par utilisateur
const montantTotalParUtilisateur = (requette, reponse) => {
  const { utilisateurId } = requette.params;

  const sql = `
    SELECT SUM(montantConverti) AS totalMontant
    FROM transaction
    WHERE utilisateurId = ?
  `;

  db.query(sql, [utilisateurId], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat[0]);
  });
};

//Récuperer le nombre de transactions par devise
const nombreTransactionsParDevise = (requette, reponse) => {
  const sql = `
    SELECT deviseSource AS devise, COUNT(*) AS nombreTransactions
    FROM transaction
    GROUP BY deviseSource
    UNION
    SELECT deviseCible AS devise, COUNT(*) 
    FROM transaction
    GROUP BY deviseCible
  `;

  db.query(sql, (erreur, resultat) => {
    if (erreur)
      return reponse
        .status(500)
        .json({ error: "Erreur lors du calcul des transactions par devise" });
    reponse.status(200).json(resultat);
  });
};


//Exportation
module.exports = {
  creerTransaction,
  getAllTransactions,
  getTransactionParId,
  mettreAJourTransaction,
  nombreTransactionsParDevise,
  montantTotalParUtilisateur,
  pertesParPeriode,
  beneficesParPeriode,
  montantTotalParPeriode,
  listerTransactionsUtilisateur,
  chercherParPeriode,
  chercherParDevise,
  chercherParUtilisateur,
  chercherParDate,
};

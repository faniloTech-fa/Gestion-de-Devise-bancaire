//Importation de la base de donnée
const db = require("../base/baseDevice");
const ExcelJS = require("exceljs");
const PDFDocument = require("pdfkit");

// Création d'une transaction basée sur la base de données locale
const creerTransaction = async (requette, reponse) => {
  const { montant, deviseSource, deviseCible, dateTransaction, utilisateurId } =
    requette.body;

  try {
    // 1. Récupérer l'ID et le tauxAchat de la devise source
    const [sourceDeviseRows] = await db
      .promise()
      .query("SELECT id FROM devise WHERE codeISO = ?", [deviseSource]);

    if (sourceDeviseRows.length === 0) {
      return reponse.status(400).json({ error: "Devise source non trouvée." });
    }

    const deviseSourceId = sourceDeviseRows[0].id;

    const [sourceTauxRows] = await db
      .promise()
      .query(
        "SELECT tauxAchat FROM taux WHERE deviseId = ? AND dateChange = ?",
        [deviseSourceId, dateTransaction]
      );

    if (sourceTauxRows.length === 0) {
      return reponse
        .status(400)
        .json({ error: "Taux source introuvable pour la date." });
    }

    const tauxSource = sourceTauxRows[0].tauxAchat;

    // 2. Récupérer l'ID et le tauxVente de la devise cible
    const [cibleDeviseRows] = await db
      .promise()
      .query("SELECT id FROM devise WHERE codeISO = ?", [deviseCible]);

    if (cibleDeviseRows.length === 0) {
      return reponse.status(400).json({ error: "Devise cible non trouvée." });
    }

    const deviseCibleId = cibleDeviseRows[0].id;

    const [cibleTauxRows] = await db
      .promise()
      .query(
        "SELECT tauxVente FROM taux WHERE deviseId = ? AND dateChange = ?",
        [deviseCibleId, dateTransaction]
      );

    if (cibleTauxRows.length === 0) {
      return reponse
        .status(400)
        .json({ error: "Taux cible introuvable pour la date." });
    }

    const tauxCible = cibleTauxRows[0].tauxVente;

    // 3. Calcul du taux de conversion approximatif
    const tauxConversion = tauxCible / tauxSource;

    const montantConverti = montant * tauxConversion;
    const marge = montantConverti * 0.05; // 5% de marge
    const montantFinal = montantConverti - marge;

    // 4. Insertion de la transaction
    const sqlInsert = `
      INSERT INTO transactiontaux
      (montant, deviseSource, deviseCible, montantConverti, dateTransaction, marge, utilisateurId) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    await db
      .promise()
      .query(sqlInsert, [
        montant,
        deviseSource,
        deviseCible,
        montantFinal,
        dateTransaction,
        marge,
        utilisateurId,
      ]);

    reponse.status(201).json({
      message: "Transaction créée avec succès.",
      montantConverti: montantFinal.toFixed(2),
      marge: marge.toFixed(2),
      tauxUtilisé: tauxConversion.toFixed(4),
    });
  } catch (error) {
    console.error("❌ Erreur lors de la création de la transaction :", error);
    return reponse.status(500).json({
      error: "Erreur serveur lors de la création de la transaction.",
    });
  }
};

// Récupération de toutes les transactions
const getAllTransactions = (requette, reponse) => {
  const sql = `
SELECT 
  t.id,
  t.montant,
  ds.codeISO AS deviseSource,
  dc.codeISO AS deviseCible,
  t.montantConverti,
  t.dateTransaction,
  t.marge,
  u.nom AS utilisateur
FROM transactiontaux t
JOIN devise ds ON t.deviseSource = ds.codeISO
JOIN devise dc ON t.deviseCible = dc.codeISO
JOIN utilisateur u ON t.utilisateurId = u.id
ORDER BY t.dateTransaction DESC;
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
  ds.codeISO AS deviseSource,
  dc.codeISO AS deviseCible,
  t.montantConverti,
  t.dateTransaction,
  t.marge,
  u.nom AS utilisateur
FROM transactiontaux t
JOIN devise ds ON t.deviseSource = ds.codeISO
JOIN devise dc ON t.deviseCible = dc.codeISO
JOIN utilisateur u ON t.utilisateurId = u.id
WHERE t.id = ?
LIMIT 1;
`;

  db.query(sql, [id], (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la récupération de la transaction !", erreur);
      return reponse.status(500).json({ error: "Erreur serveur." });
    }

    if (resultat.length === 0) {
      return reponse.status(404).json({ error: "Transaction non trouvée." });
    }

    reponse.status(200).json(resultat[0]);
  });
};

// Mise à jour d'une transaction
const mettreAJourTransaction = async (requette, reponse) => {
  const { id } = requette.params;
  const { montant, deviseSource, deviseCible, dateTransaction, utilisateurId } =
    requette.body;

  try {
    // 1. Récupérer ID et tauxAchat de la devise source
    const [sourceDeviseRows] = await db
      .promise()
      .query("SELECT id FROM devise WHERE codeISO = ?", [deviseSource]);

    if (sourceDeviseRows.length === 0) {
      return reponse.status(400).json({ error: "Devise source non trouvée." });
    }

    const deviseSourceId = sourceDeviseRows[0].id;

    const [sourceTauxRows] = await db
      .promise()
      .query(
        "SELECT tauxAchat FROM taux WHERE deviseId = ? AND dateChange = ?",
        [deviseSourceId, dateTransaction]
      );

    if (sourceTauxRows.length === 0) {
      return reponse
        .status(400)
        .json({ error: "Taux source introuvable pour la date." });
    }

    const tauxSource = sourceTauxRows[0].tauxAchat;

    // 2. Récupérer ID et tauxVente de la devise cible
    const [cibleDeviseRows] = await db
      .promise()
      .query("SELECT id FROM devise WHERE codeISO = ?", [deviseCible]);

    if (cibleDeviseRows.length === 0) {
      return reponse.status(400).json({ error: "Devise cible non trouvée." });
    }

    const deviseCibleId = cibleDeviseRows[0].id;

    const [cibleTauxRows] = await db
      .promise()
      .query(
        "SELECT tauxVente FROM taux WHERE deviseId = ? AND dateChange = ?",
        [deviseCibleId, dateTransaction]
      );

    if (cibleTauxRows.length === 0) {
      return reponse
        .status(400)
        .json({ error: "Taux cible introuvable pour la date." });
    }

    const tauxCible = cibleTauxRows[0].tauxVente;

    // 3. Calcul du taux de conversion approximatif
    const tauxConversion = tauxCible / tauxSource;
    const montantConverti = montant * tauxConversion;
    const marge = montantConverti * 0.05; // 5% de marge
    const montantFinal = montantConverti - marge;

    // 4. Mise à jour de la transaction
    const sqlUpdate = `
      UPDATE transactiontaux 
      SET montant = ?, deviseSource = ?, deviseCible = ?, montantConverti = ?, dateTransaction = ?, marge = ?, utilisateurId = ?
      WHERE id = ?
    `;

    const [resultatMaj] = await db
      .promise()
      .query(sqlUpdate, [
        montant,
        deviseSource,
        deviseCible,
        montantFinal,
        dateTransaction,
        marge,
        utilisateurId,
        id,
      ]);

    if (resultatMaj.affectedRows === 0) {
      return reponse.status(404).json({ error: "Transaction non trouvée." });
    }

    reponse.status(200).json({
      message: "Transaction mise à jour avec succès.",
      montantConverti: montantFinal.toFixed(2),
      marge: marge.toFixed(2),
      tauxUtilisé: tauxConversion.toFixed(4),
    });
  } catch (error) {
    console.error("❌ Erreur lors de la mise à jour :", error);
    return reponse
      .status(500)
      .json({ error: "Erreur serveur lors de la mise à jour." });
  }
};


//Recherche de transaction par date
const chercherParDate = (requette, reponse) => {
  const { date } = requette.query;
  const sql = "SELECT * FROM transactiontaux WHERE dateTransaction = ?";
  db.query(sql, [date], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat);
  });
};

//Recherche de transaction par utilisateur
const chercherParUtilisateur = (requette, reponse) => {
  const { utilisateurId } = requette.params;
  const sql = "SELECT * FROM transactiontaux WHERE utilisateurId = ?";
  db.query(sql, [utilisateurId], (erreur, resultat) => {
    if (erreur) return reponse.status(500).json({ error: "Erreur serveur" });
    reponse.status(200).json(resultat);
  });
};

//Recherche de transaction par devise
const chercherParDevise = (requette, reponse) => {
  const { devise } = requette.query;
  const sql = `
    SELECT * FROM transactiontaux 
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
    SELECT * FROM transactiontaux 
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
    SELECT t.*, u.nom AS nomUtilisateur
    FROM transactiontaux t
    JOIN utilisateur u ON t.utilisateurId = u.id
    JOIN taux ON t.deviseSource = taux.nom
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
    FROM transactiontaux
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
    FROM transactiontaux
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
    SELECT SUM(montant * marge) AS totalPertes
    FROM transactiontaux
    WHERE dateTransaction BETWEEN ? AND ?
    AND marge < 0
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
    FROM transactiontaux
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
    FROM transactiontaux
    GROUP BY deviseSource
    UNION
    SELECT deviseCible AS devise, COUNT(*) 
    FROM transactiontaux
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

//Exporter les transactions en excel
const exporterTransactionsExcel = (req, res) => {
  const query = `
    SELECT 
      t.id,
      t.montant,
      ds.codeISO AS deviseSource,
      dc.codeISO AS deviseCible,
      t.montantConverti,
      t.dateTransaction,
      t.marge,
      u.nom AS utilisateur
    FROM transactiontaux t
    JOIN devise ds ON t.deviseSource = ds.codeISO
    JOIN devise dc ON t.deviseCible = dc.codeISO
    JOIN utilisateur u ON t.utilisateurId = u.id
    ORDER BY t.dateTransaction DESC
  `;

  db.query(query, async (err, rows) => {
    if (err) {
      console.error("Erreur lors de l'exécution de la requête :", err);
      return res
        .status(500)
        .json({ message: "Erreur requête SQL", erreur: err.message });
    }

    try {
      console.info("Nombre de lignes récupérées :", rows.length);

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Transactions");

      worksheet.columns = [
        { header: "ID", key: "id", width: 10 },
        { header: "Montant", key: "montant", width: 15 },
        { header: "Devise Source", key: "deviseSource", width: 20 },
        { header: "Devise Cible", key: "deviseCible", width: 20 },
        { header: "Montant Converti", key: "montantConverti", width: 20 },
        { header: "Date", key: "dateTransaction", width: 20 },
        { header: "Marge", key: "marge", width: 15 },
        { header: "Utilisateur", key: "utilisateur", width: 20 },
      ];

      rows.forEach((row) => worksheet.addRow(row));

      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      res.setHeader(
        "Content-Disposition",
        "attachment; filename=transactions.xlsx"
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      console.error("Erreur lors de la génération du fichier Excel :", error);
      res
        .status(500)
        .json({ message: "Erreur export Excel", erreur: error.message });
    }
  });
};

//Exporter les transactions en pdf 
const exporterTransactionsPDF = (req, res) => {
  const query = `
    SELECT 
      t.id,
      t.montant,
      ds.codeISO AS deviseSourceNom,
      dc.codeISO AS deviseCibleNom,
      t.montantConverti,
      t.dateTransaction,
      t.marge,
      u.nom AS utilisateurNom
    FROM transactiontaux t
    JOIN devise ds ON t.deviseSource = ds.codeISO
    JOIN devise dc ON t.deviseCible = dc.codeISO
    JOIN utilisateur u ON t.utilisateurId = u.id
    ORDER BY t.dateTransaction DESC
  `;

  db.query(query, (err, rows) => {
    if (err) {
      console.error("Erreur lors de la requête SQL :", err);
      return res
        .status(500)
        .json({
          message: "Erreur lors de l’exécution de la requête",
          erreur: err.message,
        });
    }

    const doc = new PDFDocument({ margin: 30, size: "A4" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=transactions.pdf"
    );
    doc.pipe(res);

    doc.fontSize(18).text("Liste des Transactions", { align: "center" });
    doc.moveDown();

    if (rows.length === 0) {
      doc.fontSize(12).text("Aucune transaction trouvée.");
    } else {
      rows.forEach((row, index) => {
        doc
          .fontSize(10)
          .text(`Transaction ${index + 1}`, { underline: true })
          .moveDown(0.2)
          .text(`Date : ${row.dateTransaction}`)
          .text(`Utilisateur : ${row.utilisateurNom}`)
          .text(`Montant : ${row.montant} ${row.deviseSourceNom}`)
          .text(
            `Montant Converti : ${row.montantConverti} ${row.deviseCibleNom}`
          )
          .text(`Marge : ${row.marge}`)
          .moveDown(1);
      });
    }

    doc.end();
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
  exporterTransactionsExcel,
  exporterTransactionsPDF,
};

//Importation de la base de donnée
const db = require("../base/baseDevice");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const getUtilisateur = (requette, reponse) => {
  const slq = "SELECT * FROM utilisateur";

  db.query(slq, (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur de récuperation des utilisateurs", erreur);
      reponse.status(500).json({ error: "Erreur Serveur" });
    }
    reponse.status(200).json({ utilisateurs: resultat });
  });
};

// Création d’un utilisateur
const createUtilisateur = async (requette, reponse) => {
  const { nom, email, motDePasse, role } = requette.body;
  const motDePasseHache = await bcrypt.hash(motDePasse, 10);

  // Vérifier si l'email existe déjà
  const checkEmailSql = "SELECT * FROM utilisateur WHERE email = ?";
  db.query(checkEmailSql, [email], (errCheck, resultCheck) => {
    if (errCheck) {
      console.error("Erreur lors de la vérification de l'email :", errCheck);
      return reponse.status(500).json({ error: "Erreur serveur." });
    }

    if (resultCheck.length > 0) {
      return reponse.status(400).json({ error: "Email déjà utilisé." });
    }

    // Si l’email n’existe pas, insérer l’utilisateur
    const sqlInsert =
      "INSERT INTO utilisateur (nom, email, motDePasse, role) VALUES (?, ?, ?, ?)";
    db.query(
      sqlInsert,
      [nom, email, motDePasseHache, role],
      (errInsert, resultInsert) => {
        if (errInsert) {
          console.error(
            "Erreur lors de la création de l'utilisateur :",
            errInsert
          );
          return reponse
            .status(500)
            .json({ error: "Erreur serveur lors de la création." });
        }

        reponse.status(201).json({
          message: "Utilisateur créé avec succès.",
          utilisateurId: resultInsert.insertId,
        });
      }
    );
  });
};

//Récuperer un utilisateur par son id
const getUtilisateurById = (requette, reponse) => {
  const id = requette.params.id;
  const sql = "SELECT * FROM utilisateur WHERE id = ?";

  db.query(sql, [id], (erreur, resultat) => {
    if (erreur) {
      console.error(
        "Erreur lors de la récupération de l'utilisateur :",
        erreur
      );
      return reponse.status(500).json({ error: "Erreur serveur." });
    }

    if (resultat.length === 0) {
      return reponse.status(404).json({ error: "Utilisateur non trouvé." });
    }

    reponse.status(200).json({ utilisateur: resultat[0] });
  });
};

// Dans utilisateurController.js
const getUtilisateurByIdName = (req, res) => {
  const { id } = req.params;
  
  db.query("SELECT nom, role FROM utilisateur WHERE id = ?", [id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Erreur de base de données" });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.json(results[0]);
  });
};

// //Modifier un utilisateur
// const updateUtilisateur = async (requette, reponse) => {
//   const id = requette.params.id;
//   const { nom, email, motDePasse, role } = requette.body;

//   try {
//     // Hachage du mot de passe
//     const motDePasseHache = await bcrypt.hash(motDePasse, 10);

//     const sql = `
//       UPDATE utilisateur
//       SET nom = ?, email = ?, motDePasse = ?, role = ?
//       WHERE id = ?
//     `;

//     db.query(
//       sql,
//       [nom, email, motDePasseHache, role, id],
//       (erreur, resultat) => {
//         if (erreur) {
//           console.error(
//             "Erreur lors de la mise à jour de l'utilisateur :",
//             erreur
//           );
//           return reponse.status(500).json({ error: "Erreur serveur." });
//         }

//         if (resultat.affectedRows === 0) {
//           return reponse.status(404).json({ error: "Utilisateur non trouvé." });
//         }

//         reponse
//           .status(200)
//           .json({ message: "Utilisateur mis à jour avec succès." });
//       }
//     );
//   } catch (err) {
//     console.error("Erreur lors du hachage du mot de passe :", err);
//     return reponse.status(500).json({ error: "Erreur de hachage." });
//   }
// };

const updateUtilisateur = async (requette, reponse) => {
  const id = requette.params.id;
  const { nom, email, motDePasse, role } = requette.body;

  try {
    let sql;
    let params;

    if (motDePasse) {
      // Si mot de passe fourni, on le hache et on met à jour
      const motDePasseHache = await bcrypt.hash(motDePasse, 10);
      sql = `
        UPDATE utilisateur
        SET nom = ?, email = ?, motDePasse = ?, role = ?
        WHERE id = ?
      `;
      params = [nom, email, motDePasseHache, role, id];
    } else {
      // Si pas de mot de passe fourni, on ne met pas à jour le mot de passe
      sql = `
        UPDATE utilisateur
        SET nom = ?, email = ?, role = ?
        WHERE id = ?
      `;
      params = [nom, email, role, id];
    }

    db.query(sql, params, (erreur, resultat) => {
      if (erreur) {
        console.error(
          "Erreur lors de la mise à jour de l'utilisateur :",
          erreur
        );
        return reponse.status(500).json({ error: "Erreur serveur." });
      }

      if (resultat.affectedRows === 0) {
        return reponse.status(404).json({ error: "Utilisateur non trouvé." });
      }

      reponse
        .status(200)
        .json({ message: "Utilisateur mis à jour avec succès." });
    });
  } catch (err) {
    console.error("Erreur lors du traitement :", err);
    return reponse.status(500).json({ error: "Erreur de traitement." });
  }
};
//Recherche d'utilisateurs
const searchUtilisateurs = (requette, reponse) => {
  const { nom, email, role } = requette.query;

  // Construction dynamique de la requête SQL
  let sql = "SELECT * FROM utilisateur WHERE 1=1";
  const params = [];

  if (nom) {
    sql += " AND nom LIKE ?";
    params.push(`%${nom}%`);
  }

  if (email) {
    sql += " AND email LIKE ?";
    params.push(`%${email}%`);
  }

  if (role) {
    sql += " AND role = ?";
    params.push(role);
  }

  db.query(sql, params, (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la recherche d'utilisateurs :", erreur);
      return reponse.status(500).json({ error: "Erreur serveur." });
    }

    reponse.status(200).json({ utilisateurs: resultat });
  });
};

//Suppresion d'un utilisateur
const supprimerUtilisateur = (requette, reponse) => {
  const utilisateurId = requette.params.id;

  const sql = "DELETE FROM utilisateur WHERE id = ?";
  db.query(sql, [utilisateurId], (erreur, resultat) => {
    if (erreur) {
      console.error("Erreur lors de la suppression de l'utilisateur :", erreur);
      return reponse
        .status(500)
        .json({ error: "Erreur serveur lors de la suppression." });
    }

    if (resultat.affectedRows === 0) {
      return reponse.status(404).json({ error: "Utilisateur non trouvé." });
    }

    reponse.status(200).json({ message: "Utilisateur supprimé avec succès." });
  });
};

//Connexion d'un utilisateur
const login = (req, res) => {
  const { email, motDePasse } = req.body;

  const sql = "SELECT * FROM utilisateur WHERE email = ?";
  db.query(sql, [email], async (err, resultats) => {
    if (err) return res.status(500).json({ error: "Erreur serveur." });
    if (resultats.length === 0)
      return res.status(404).json({ error: "Utilisateur non trouvé." });

    const utilisateur = resultats[0];

    //Ne pas hacher à nouveau, comparer directement
    const motDePasseValide = await bcrypt.compare(
      motDePasse,
      utilisateur.motDePasse
    );

    console.info(
      `entré : ${motDePasse}, dans la base : ${utilisateur.motDePasse}`
    );

    if (!motDePasseValide)
      return res.status(401).json({ error: "Mot de passe incorrect." });

    const token = jwt.sign(
      {
        id: utilisateur.id,
        email: utilisateur.email,
        role: utilisateur.role,
      },
      "monSuperSecret123!",
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Connexion réussie.", token });
  });
};

// Déconnexion d'un utilisateur
const logout = (req, res) => {
  res.status(200).json({ message: "Déconnexion réussie." });
};

//Exportation
module.exports = {
  getUtilisateur,
  createUtilisateur,
  getUtilisateurById,
  updateUtilisateur,
  login,
  searchUtilisateurs,
  supprimerUtilisateur,
  logout,
  getUtilisateurByIdName,
};

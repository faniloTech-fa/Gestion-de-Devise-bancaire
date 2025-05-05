const jwt = require("jsonwebtoken");

function verifierToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Token non fourni." });
  }

  jwt.verify(token, "votre_clé_secrète", (err, utilisateur) => {
    if (err) {
      return res.status(403).json({ error: "Token invalide." });
    }

    req.utilisateur = utilisateur;
    next();
  });
}

module.exports = verifierToken;

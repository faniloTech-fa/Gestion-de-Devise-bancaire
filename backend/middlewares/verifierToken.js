const jwt = require("jsonwebtoken");

function verifierToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token non fourni ou mal formé." });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, "monSuperSecret123!", (err, utilisateur) => { // même clé ici
    if (err) {
      return res.status(403).json({ error: "Token invalide." });
    }

    req.utilisateur = utilisateur;
    next();
  });
}
module.exports = verifierToken;

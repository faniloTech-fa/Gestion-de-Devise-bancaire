function verifierRole(roleAutorise) {
  return (req, res, next) => {
    const utilisateur = req.utilisateur; // Injecté depuis un middleware d'authentification

    if (!utilisateur) {
      return res.status(401).json({ error: "Utilisateur non authentifié." });
    }

    if (utilisateur.role !== roleAutorise) {
      return res
        .status(403)
        .json({ error: "Accès interdit : rôle insuffisant." });
    }

    next();
  };
}

module.exports = verifierRole;

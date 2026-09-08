const mysql = require("mysql2");

const configuration = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "devisedb",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Pool de connexions pour Express: evite l'etat "connection is closed".
const db = mysql.createPool(configuration);

const verifierConnexion = async () => {
  const connexion = await db.promise().getConnection();
  try {
    await connexion.ping();
  } finally {
    connexion.release();
  }
};

db.verifierConnexion = verifierConnexion;
db.configuration = {
  host: configuration.host,
  port: configuration.port,
  user: configuration.user,
  database: configuration.database,
};

module.exports = db;

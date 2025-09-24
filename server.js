// Import des modules
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Initialisation de l’app
const app = express();
app.use(cors());
app.use(express.json());

// Connexion à MongoDB (si tu n’as pas encore de base, on mettra Atlas plus tard)
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mernapp", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connecté à MongoDB"))
.catch(err => console.error("❌ Erreur MongoDB:", err));

// Route test
app.get("/", (req, res) => {
  res.send("Backend MERN fonctionne 🚀");
});

// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});

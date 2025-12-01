const express = require("express");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const app = express();
app.use(express.json());

// Charger le fichier YAML
const swaggerDocument = YAML.load("./swagger.yaml");

// Route Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Exemple de route API
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from API!" });
});

// Lancer le serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
  console.log(` Swagger docs: http://localhost:${PORT}/api-docs`);
});

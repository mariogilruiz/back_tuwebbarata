//-----importaciones
const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const cors = require("cors");

// Rutas
const userRoutes = require("./src/api/routes/user.routes");
const mailRoutes = require("./src/api/routes/mail.routes");
const imagesRoutes = require("./src/api/routes/images.routes");
const datasRoutes = require("./src/api/routes/datas.routes");


const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN;
const API_SECRET = process.env.API_SECRET;

//-----configuraciones
const app = express();
app.use(express.json());

// Servir imágenes estáticamente
const path = require("path");
app.use(
  "/images",
  express.static(path.join(__dirname, "src", "data", "images")),
);

// Habilita CORS
app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Accept", "Content-Type", "x-api-key"],
  }),
);

function requireApiKey(req, res, next) {
  if (!API_SECRET) {
    return res
      .status(500)
      .json({ message: "Falta API_SECRET en variables de entorno" });
  }

  const apiKey = req.headers["x-api-key"];

  if (!apiKey || apiKey !== API_SECRET) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  return next();
}

// Conexión a MongoDB (ajusta las credenciales según tu entorno)
const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI);
mongoose.connection.on("connected", () => {
  console.log("Conectado a MongoDB");
});
mongoose.connection.on("error", (err) => {
  console.error("Error de conexión a MongoDB:", err);
});

//-----inicio de rutas
app.get("/", (req, res) => {
  res.send("Hola mundo soy el BACK de tuwebbarata.com");
});

// Rutas de usuarios y contacto
app.use("/api", userRoutes);
app.use("/api/contact", mailRoutes);
app.use("/images", imagesRoutes); // GET dinámico de imágenes
app.use("/data", requireApiKey, datasRoutes);

//-----iniciar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(
    `Hola soy el BACK de tuwebbarata.com, el Servidor escuchando en el puerto ${PORT}`,
  );
});

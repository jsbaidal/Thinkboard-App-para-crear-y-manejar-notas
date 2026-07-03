// ============================================================
//  server.js — Entry point de la aplicación
// ============================================================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import { dbConnection } from "../config/db.js";
import notesRoutes from "./routes/notesRoutes.js";
import { rateLimiter } from "../middleware/rateLimiter.js";

// ----------------------------------------------------------
//  Configuración de la app
// ----------------------------------------------------------
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();
if (process.env.NODE_ENV !== "production") {
  app.use(cors({ origin: "http://localhost:5173" }));
}
// ----------------------------------------------------------
//  Middlewares globales
// ----------------------------------------------------------
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json()); // Parsea el body como JSON
app.use(express.urlencoded({ extended: true })); // Parsea form-data
app.use(rateLimiter);

// ----------------------------------------------------------
//  Rutas
// ----------------------------------------------------------
app.use("/api/notes", notesRoutes);
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}
// ----------------------------------------------------------
//  Conexión a la base de datos + arranque del servidor
// ----------------------------------------------------------
const startServer = async () => {
  await dbConnection();

  app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
  });
};

startServer();

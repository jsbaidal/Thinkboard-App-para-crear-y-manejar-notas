// ============================================================
//  server.js — Entry point de la aplicación
// ============================================================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { dbConnection } from "../config/db.js";
import notesRoutes from "./routes/notesRoutes.js";
import { rateLimiter } from "../middleware/rateLimiter.js";

// ----------------------------------------------------------
//  Configuración de la app
// ----------------------------------------------------------
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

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

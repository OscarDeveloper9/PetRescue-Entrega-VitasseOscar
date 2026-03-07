import "dotenv/config";
import express from "express";
import swaggerUiExpress from "swagger-ui-express";
import { specs } from "./config/swagger.js";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";
import adoptionsRouter from "./routes/adoption.router.js";
import sessionsRouter from "./routes/sessions.router.js";
import mocksRouter from "./routes/mocks.router.js";

import path from "path";
import { fileURLToPath } from "url";

import errorHandler from "./middlewares/errorHandler.js";
import logger from "./utils/logger.js";

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares base
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("🚀 AdoptMe API running");
});

// Middleware de archivos estáticos
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

// Logger middleware
app.use((req, res, next) => {
  req.logger = logger;
  req.logger.http(`${req.method} ${req.url}`);
  next();
});

// Swagger UI
app.use("/apidocs", swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

// Rutas
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/api/adoptions", adoptionsRouter);
app.use("/api/sessions", sessionsRouter);
app.use("/api/mocks", mocksRouter);

// Middleware de errores (SIEMPRE al final)
app.use(errorHandler);

// Conexión a MongoDB
try {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("✅ MongoDB connected");
} catch (error) {
  console.error("❌ Mongo connection error:", error.message);
}

// Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

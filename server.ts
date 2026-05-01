import express, { Request, Response, NextFunction } from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

dotenv.config();

// --- Models (Beginner-friendly: kept in main server for simplicity or imported) ---
// I'll create separate files for models for better organization but define types here if needed.

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Database Connection
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    console.warn("MONGODB_URI not found. Backend will fail but server starts for frontend preview.");
  } else {
    mongoose.connect(MONGODB_URI)
      .then(() => console.log("Connected to MongoDB"))
      .catch(err => console.error("MongoDB connection error:", err));
  }

  // --- API Routes ---

  // Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
  });

  // Auth & CRUD routes will be imported or defined here.
  // For this beginner-friendly app, I'll implement them in src/server/routes for modularity.
  
  // Dynamic Route Imports (we'll create these files next)
  const { authRouter } = await import("./src/server/routes/auth");
  const { projectRouter } = await import("./src/server/routes/projects");
  const { taskRouter } = await import("./src/server/routes/tasks");

  app.use("/api/auth", authRouter);
  app.use("/api/projects", projectRouter);
  app.use("/api/tasks", taskRouter);

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();

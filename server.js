import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookie from "cookie-parser";
import mongoose from "mongoose";
import axios from "axios";
// import uuid from "uuid";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import multer from "multer";
import PG from "pg";

import connectDB from "./Db/db.js";   // ✅ DB connection function
import authRoutes from "./routes/auth.js";   // ✅ router file

dotenv.config();

// ✅ Connect DB
connectDB();

const app = express();

// Re-create __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(express.json()); // handles JSON body
app.use(cookie());
app.use(cors());

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", authRoutes);

// Optional: Serve index.html manually
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Test route
app.get("/ping", (req, res) => {
  res.send("connection successfully !");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

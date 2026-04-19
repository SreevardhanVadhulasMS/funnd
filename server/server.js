import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import passport from "./config/passport.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import advisorRoute from "./routes/advisor.js";

// 1. Load env variables FIRST
dotenv.config();

// 2. Connect DB
connectDB();

// 3. Initialize app
const app = express();

// 4. Core middlewares
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// 5. Passport init BEFORE routes
app.use(passport.initialize());

// 6. Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/advisor", advisorRoute);

// 7. Health check (optional but useful)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// 8. Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  console.log("ENV CHECK:", process.env.MONGO_URI ? "Loaded" : "Missing");
});
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");
const protectedRoutes = require("./routes/protected.routes");
const activityRoutes = require("./routes/activity.routes");



const app = express();

/* =====================
   MIDDLEWARE
===================== */
app.use(cors());
app.use(express.json());

/* =====================
   ROUTES
===================== */

// Root test route
app.get("/", (req, res) => {
  res.status(200).send("🚀 HopOn Backend is running");
});

// API test route
app.get("/api/test", (req, res) => {
  res.json({ message: "API working 🚀" });
});

// Auth routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);

app.use("/api/activities", activityRoutes);

/* =====================
   DATABASE
===================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });

/* =====================
   SERVER
===================== */
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});

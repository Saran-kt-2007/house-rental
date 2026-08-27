const path    = require("path");
const express = require("express");
const cors    = require("cors");

const authRoutes      = require("./routes/authRoutes");
const userRoutes      = require("./routes/userRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const activityRoutes  = require("./routes/activityRoutes");
const propertyRoutes  = require("./routes/propertyRoutes");
const bookingRoutes   = require("./routes/bookingRoutes");
const errorHandler    = require("./middleware/errorHandler");

const app = express();

// ── Middleware ────────────────────────────────────────────────
const corsOptions = {
  origin: ['https://house-rental-mocha.vercel.app', 'http://localhost:8080', 'http://127.0.0.1:8080'],
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── API Routes ────────────────────────────────────────────────
app.use("/api/auth",       authRoutes);
app.use("/api/users",      userRoutes);
app.use("/api/dashboard",  dashboardRoutes);
app.use("/api/activity",   activityRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/houses",     propertyRoutes);
app.use("/api/bookings",   bookingRoutes);

// ── Serve Client Static Files ─────────────────────────────────
const clientPath = path.join(__dirname, "../client");
app.use(express.static(clientPath));

// ── 404 API Route Handler ──────────────────────────────────────
app.use("/api/*", (req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found" });
});

// Fallback — serve index.html for any unknown page navigation route
app.get("*", (req, res) => {
  res.sendFile(path.join(clientPath, "index.html"));
});

app.use(errorHandler);

module.exports = app;

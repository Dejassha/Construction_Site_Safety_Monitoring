const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const bodyParser = require("body-parser");
require("dotenv").config();

// Routes
const projectRoutes = require("./routes/projectRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

// Models
const Projects = require("./models/Project");
const Employees = require("./models/employees");

// Utils
const { detectSafety } = require("./utils/detect");

const app = express();
const PORT = process.env.PORT || 5000;

// ======================
// Middleware
// ======================
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(bodyParser.json({ limit: "10mb" }));

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ======================
// Routes
// ======================
app.use("/api/projects", projectRoutes);
app.use("/api/employees", employeeRoutes);

// ======================
// Dashboard Count API
// ======================
app.get("/api/dashboard-count", async (req, res) => {
  try {
    const projectCount = await Projects.countDocuments();
    const employeeCount = await Employees.countDocuments();

    res.json({ projectCount, employeeCount });
  } catch (err) {
    console.error("Dashboard count error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ======================
// Employee Detail API
// ======================
app.get("/api/employees/:id", async (req, res) => {
  try {
    const employee = await Employees.findById(req.params.id).populate(
      "project",
      "name"
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (err) {
    console.error("Employee fetch error:", err);
    res.status(500).json({ message: err.message });
  }
});

// ======================
// Safety Detection API
// ======================
app.post("/api/detect", async (req, res) => {
  try {
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ error: "No image received" });
    }

    const result = await detectSafety(image);
    res.json(result);
  } catch (err) {
    console.error("Detection error:", err.message);
    res.status(500).json({
      error: "Detection failed",
      details: err.message,
    });
  }
});

// ======================
// Default Route
// ======================
app.get("/", (req, res) => {
  res.send("🚀 Backend server running successfully");
});

// ======================
// MongoDB Connection + Server Start
// ======================
mongoose
  .connect(
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/safety_detection"
  )
  .then(() => {
    console.log("✅ MongoDB connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const Employee = require("../models/employees");

// =======================
// GET all projects
// =======================
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// =======================
// CREATE project (CASE-INSENSITIVE)
// =======================
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Project name required" });
    }

    // 🔥 CASE-INSENSITIVE CHECK
    const exists = await Project.findOne({
      name: { $regex: `^${name.trim()}$`, $options: "i" },
    });

    if (exists) {
      return res.status(409).json({
        message: "Project already exists",
      });
    }

    await Project.create({ name: name.trim() });

    return res.status(201).json({
      message: "Project created successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: "Server error",
    });
  }
});

// =======================
// UPDATE project (CASE-INSENSITIVE)
// =======================
router.put("/:id", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Project name required" });
    }

    const exists = await Project.findOne({
      name: { $regex: `^${name.trim()}$`, $options: "i" },
      _id: { $ne: req.params.id },
    });

    if (exists) {
      return res.status(409).json({
        message: "Project already exists",
      });
    }

    await Project.findByIdAndUpdate(req.params.id, {
      name: name.trim(),
    });

    res.json({ message: "Project updated successfully" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// =======================
// DELETE project
// =======================
router.delete("/:id", async (req, res) => {
  try {
    await Employee.deleteMany({ project: req.params.id });
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted successfully" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

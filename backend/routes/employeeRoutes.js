const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const Employee = require("../models/employees");

// =======================
// Multer setup
// =======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "..", "uploads");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// =======================
// 🔍 REAL-TIME CHECK APIs
// =======================
router.get("/check-email", async (req, res) => {
  const { email, excludeId } = req.query;
  const exists = await Employee.findOne({
    email,
    ...(excludeId && { _id: { $ne: excludeId } }),
  });
  res.json({ exists: !!exists });
});

router.get("/check-phone", async (req, res) => {
  const { phone, excludeId } = req.query;
  const exists = await Employee.findOne({
    phone,
    ...(excludeId && { _id: { $ne: excludeId } }),
  });
  res.json({ exists: !!exists });
});

router.get("/check-photo", async (req, res) => {
  const { hash, excludeId } = req.query;
  if (!hash) return res.json({ exists: false });

  const exists = await Employee.findOne({
    photoHash: hash,
    ...(excludeId && { _id: { $ne: excludeId } }),
  });
  res.json({ exists: !!exists });
});

// =======================
// GET employees (LIST SHOW)
// =======================
router.get("/", async (req, res) => {
  const employees = await Employee.find()
    .populate("project", "name")
    .sort({ createdAt: -1 });

  res.json(employees);
});

// =======================
// CREATE employee  ✅ PERFECT PHOTO DUPLICATE BLOCK
// =======================
router.post("/", upload.single("picture"), async (req, res) => {
  const { name, email, phone, project } = req.body;

  if (await Employee.findOne({ email }))
    return res.status(409).json({ message: "Email already exists" });

  if (await Employee.findOne({ phone }))
    return res.status(409).json({ message: "Phone number already exists" });

  let photoHash = null;

  // 🔴 IMAGE HASH GENERATION
  if (req.file) {
    const fileBuffer = fs.readFileSync(req.file.path);
    photoHash = crypto.createHash("sha256").update(fileBuffer).digest("hex");

    const photoExists = await Employee.findOne({ photoHash });
    if (photoExists) {
      fs.unlinkSync(req.file.path); // delete uploaded duplicate file
      return res.status(409).json({ message: "Photo already exists" });
    }
  }

  const employee = new Employee({
    name,
    email,
    phone,
    project,
    picture: req.file?.filename || null,
    photoHash,
  });

  await employee.save();
  res.status(201).json({ message: "Employee created successfully" });
});

// =======================
// UPDATE employee (PHOTO DUPLICATE SAFE)
// =======================
router.put("/:id", upload.single("picture"), async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  if (!employee) return res.status(404).json({ message: "Not found" });

  employee.name = req.body.name;
  employee.email = req.body.email;
  employee.phone = req.body.phone;
  employee.project = req.body.project;

  if (req.file) {
    const fileBuffer = fs.readFileSync(req.file.path);
    const newHash = crypto
      .createHash("sha256")
      .update(fileBuffer)
      .digest("hex");

    const photoExists = await Employee.findOne({
      photoHash: newHash,
      _id: { $ne: req.params.id },
    });

    if (photoExists) {
      fs.unlinkSync(req.file.path);
      return res.status(409).json({ message: "Photo already exists" });
    }

    employee.picture = req.file.filename;
    employee.photoHash = newHash;
  }

  await employee.save();
  res.json({ message: "Employee updated successfully" });
});

// =======================
// DELETE employee
// =======================
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted successfully" });
});

module.exports = router;

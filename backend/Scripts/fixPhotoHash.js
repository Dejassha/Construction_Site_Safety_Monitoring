const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Employee = require("../models/employees");

mongoose.connect("mongodb://localhost/safety_detection");

(async () => {
  const employees = await Employee.find({
    picture: { $ne: null },
    photoHash: { $exists: false },
  });

  for (const emp of employees) {
    const imgPath = path.join(__dirname, "..", "uploads", emp.picture);
    if (!fs.existsSync(imgPath)) continue;

    const buffer = fs.readFileSync(imgPath);
    const hash = crypto.createHash("sha256").update(buffer).digest("hex");

    const duplicate = await Employee.findOne({
      photoHash: hash,
      _id: { $ne: emp._id },
    });

    if (duplicate) {
      console.log("Duplicate image found, skipping:", emp._id);
      continue;
    }

    emp.photoHash = hash;
    await emp.save();
    console.log("Hash added for:", emp._id);
  }

  console.log("✅ Photo hash fix completed");
  process.exit();
})();

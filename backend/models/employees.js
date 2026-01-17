const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true, // ❌ email duplicate not allowed
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true, // ❌ phone duplicate not allowed
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    picture: {
      type: String, // ✅ filename only
    },

    // ✅ THIS IS THE IMPORTANT PART
    photoHash: {
      type: String,
      unique: true, // ❌ SAME IMAGE NOT ALLOWED
      sparse: true, // allow null
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema, "employees");

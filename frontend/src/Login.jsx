import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate("/dashboard");
    } else {
      alert("Please enter Email & Password");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen relative overflow-hidden bg-blue-50">
      {/* 🔵 Professional Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500"
        animate={{ opacity: [0.95, 1, 0.95] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 📝 Login Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-white p-8 rounded-2xl shadow-xl w-96 z-10"
      >
        {/* Title */}
        <h2 className="text-2xl font-extrabold text-center text-blue-900 mb-2">
          Welcome Back
        </h2>
        <p className="text-sm text-center text-gray-500 mb-6">
          Login to continue to dashboard
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg
              focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg
              focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800
            text-white py-2 rounded-lg font-semibold transition shadow"
          >
            Login
          </motion.button>
        </form>

        {/* Footer */}
        <p className="text-xs text-gray-500 mt-6 text-center">
          © {new Date().getFullYear()} SRAD Construction
        </p>
      </motion.div>
    </div>
  );
};

export default Login;

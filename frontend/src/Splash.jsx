import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 8000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen relative overflow-hidden bg-blue-50">
      {/* 🔵 Soft Professional Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500"
        animate={{
          opacity: [0.95, 1, 0.95],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 🏗️ Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-3xl md:text-5xl font-extrabold text-white z-10 tracking-wide text-center"
      >
        Construction Site Safety Monitoring
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1.5 }}
        className="text-blue-100 mt-4 text-lg md:text-xl z-10 text-center"
      >
        Safety • Monitoring • Compliance
      </motion.p>

      {/* Divider */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 120 }}
        transition={{ delay: 2, duration: 1 }}
        className="h-1 bg-white/70 mt-6 rounded z-10"
      />

      {/* Loading Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="text-white/80 mt-6 text-sm z-10"
      >
        Initializing system...
      </motion.p>

      {/* ⏳ Loading Bar */}
      <div className="w-64 h-2 mt-3 bg-white/30 rounded-full overflow-hidden z-10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 8, ease: "linear" }}
          className="h-full bg-white rounded-full"
        />
      </div>
    </div>
  );
};

export default Splash;

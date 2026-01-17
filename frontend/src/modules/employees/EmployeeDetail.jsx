import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const EmployeeDetail = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [showImage, setShowImage] = useState(false); // 👈 popup state

  useEffect(() => {
    axios.get(`${API}/api/employees/${id}`).then((res) => {
      setEmployee(res.data);
    });
  }, [id]);

  if (!employee) {
    return <div className="p-6 text-gray-500">Loading employee details...</div>;
  }

  return (
    <div className="p-6 flex justify-center">
      <div className="bg-white border border-blue-200 rounded-xl p-6 shadow-sm w-full max-w-3xl">
        {/* ================= HEADER ================= */}
        <div className="flex items-center gap-6 mb-6">
          {/* 👇 CLICKABLE PROFILE IMAGE */}
          {employee.picture && (
            <img
              src={`${API}/uploads/${employee.picture}`}
              alt={employee.name}
              className="w-24 h-24 rounded-full border border-blue-300 object-cover cursor-pointer hover:scale-105 transition"
              onClick={() => setShowImage(true)}
            />
          )}

          <div>
            <h2 className="text-2xl font-bold text-blue-900">
              {employee.name}
            </h2>
            <p className="text-gray-500">{employee.email}</p>
          </div>
        </div>

        {/* ================= DETAILS TABLE ================= */}
        <div className="overflow-x-auto">
          <table className="w-full border border-blue-200 rounded-lg">
            <tbody>
              {Object.entries(employee).map(([key, value]) => {
                // ❌ hide unwanted fields
                if (
                  key === "_id" ||
                  key === "__v" ||
                  key === "picture" ||
                  key === "photoHash"
                )
                  return null;

                return (
                  <tr key={key} className="border-b last:border-b-0">
                    <td className="px-4 py-3 text-sm font-medium text-gray-600 capitalize bg-blue-50 w-1/3">
                      {key.replace(/_/g, " ")}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-800">
                      {typeof value === "object"
                        ? value?.name || "-"
                        : value?.toString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= IMAGE POPUP ================= */}
      {showImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setShowImage(false)}
        >
          <motion.img
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            src={`${API}/uploads/${employee.picture}`}
            alt={employee.name}
            className="max-w-[90%] max-h-[90%] rounded-xl shadow-2xl"
          />
        </motion.div>
      )}
    </div>
  );
};

export default EmployeeDetail;

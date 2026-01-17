import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get(`${API}/api/employees`).then((res) => {
      const filtered = res.data.filter((e) => e.project?._id === id);
      setEmployees(filtered);
    });
  }, [id]);

  return (
    <div className="p-6">
      <div className="bg-white border border-blue-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-blue-900 mb-4">
          Employees in this Project
        </h2>

        {employees.length === 0 ? (
          <p className="text-gray-500">No employees assigned</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {employees.map((emp) => (
              <motion.div
                key={emp._id}
                whileHover={{ scale: 1.03 }}
                onClick={() => navigate(`/employee/${emp._id}`)}
                className="cursor-pointer bg-white border border-blue-200
                rounded-lg p-4 flex items-center gap-4 shadow-sm
                hover:border-blue-400 transition"
              >
                <img
                  src={`${API}/uploads/${emp.picture}`}
                  className="w-12 h-12 rounded-full object-cover border"
                />
                <div>
                  <p className="font-semibold text-blue-900">{emp.name}</p>
                  <p className="text-sm text-gray-500">{emp.email}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;

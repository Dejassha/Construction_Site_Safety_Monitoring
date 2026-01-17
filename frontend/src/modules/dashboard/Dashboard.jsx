import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Dashboard = () => {
  const [projectsCount, setProjectsCount] = useState(0);
  const [employeesCount, setEmployeesCount] = useState(0);
  const [employees, setEmployees] = useState([]);
  const [uniqueProjects, setUniqueProjects] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const empRes = await axios.get(`${API}/api/employees`);
        const empList = empRes.data || [];

        setEmployees(empList);
        setEmployeesCount(empList.length);

        // unique projects
        const map = new Map();
        empList.forEach((e) => {
          if (e.project?._id) {
            map.set(e.project._id, e.project.name);
          }
        });

        setUniqueProjects(Array.from(map, ([id, name]) => ({ id, name })));

        const projRes = await axios.get(`${API}/api/projects`);
        setProjectsCount(projRes.data.length);
      } catch (err) {
        console.error("Dashboard error:", err);
      }
    };

    fetchData();
  }, []);

  const handleProjectClick = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="p-6">
      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-blue-200 rounded-xl p-6 text-center shadow-sm"
        >
          <h2 className="text-gray-600 text-sm uppercase tracking-wide">
            Total Projects
          </h2>
          <p className="text-4xl font-bold text-blue-900 mt-2">
            {projectsCount}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-blue-200 rounded-xl p-6 text-center shadow-sm"
        >
          <h2 className="text-gray-600 text-sm uppercase tracking-wide">
            Total Employees
          </h2>
          <p className="text-4xl font-bold text-blue-900 mt-2">
            {employeesCount}
          </p>
        </motion.div>
      </div>

      {/* ================= ASSIGNED PROJECTS ================= */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">
          Assigned Projects
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {uniqueProjects.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ scale: 1.04 }}
              onClick={() => handleProjectClick(p.id)}
              className="cursor-pointer bg-blue-900 hover:bg-blue-800
              text-white py-3 rounded-lg text-center transition shadow-sm"
            >
              {p.name}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

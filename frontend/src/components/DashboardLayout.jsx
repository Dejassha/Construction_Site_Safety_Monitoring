import React, { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaProjectDiagram,
  FaUsers,
  FaHome,
  FaCamera,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/Dashboard" },
    { name: "Projects", icon: <FaProjectDiagram />, path: "/projects" },
    { name: "Employees", icon: <FaUsers />, path: "/employees" },
    { name: "Camera", icon: <FaCamera />, path: "/camera" },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-slate-100">
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-blue-900 text-white
        transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 flex flex-col justify-between`}
      >
        {/* Logo */}
        <div>
          <div className="py-6 text-center border-b border-blue-800">
            <h2 className="text-xl font-bold tracking-wide">
              SRAD <span className="text-blue-300">Construction</span>
            </h2>
            <p className="text-xs text-blue-200 mt-1">
              Contract Management System
            </p>
          </div>

          {/* Menu */}
          <nav className="mt-6 flex flex-col">
            {menuItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-6 py-3 text-sm transition
                    ${
                      active
                        ? "bg-white text-blue-900 font-semibold"
                        : "text-blue-100 hover:bg-blue-800 hover:text-white"
                    }`}
                >
                  <span className="text-base">{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-6 py-4 text-sm
          text-blue-100 hover:bg-red-600 hover:text-white transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* ================= TOPBAR ================= */}
        <header className="flex items-center justify-between bg-white border-b px-6 py-4 shadow-sm">
          {/* Mobile Menu */}
          <button
            className="lg:hidden text-blue-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>

          <h1 className="text-lg font-semibold text-blue-900 tracking-wide">
            SRAD Construction Contract Dashboard
          </h1>

          <button
            onClick={() => navigate("/profile")}
            className="text-blue-700 hover:text-blue-900 transition"
          >
            <FaUserCircle size={30} />
          </button>
        </header>

        {/* ================= PAGE CONTENT ================= */}
        <main className="p-6 flex-1 overflow-y-auto bg-slate-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

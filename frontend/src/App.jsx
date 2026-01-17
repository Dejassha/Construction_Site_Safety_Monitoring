import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";

// Pages
import Dashboard from "./modules/dashboard/Dashboard";
import Projects from "./modules/projects/Projects";
import Employees from "./modules/employees/employees"; // ✅ FIXED CASE
import Camera from "./modules/camera/camera";
import ProjectDetail from "./modules/projects/ProjectDetail";
import EmployeeDetail from "./modules/employees/EmployeeDetail";
// Auth + Splash
import Splash from "./Splash";
import Login from "./Login";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 🔹 Splash */}
        <Route path="/" element={<Splash />} />

        {/* 🔹 Login */}
        <Route path="/login" element={<Login />} />

        {/* 🔹 Layout with Sidebar */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/camera" element={<Camera />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/employee/:id" element={<EmployeeDetail />} />
        </Route>
      </Routes>
    </Router>
  );
}

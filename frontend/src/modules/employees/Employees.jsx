import React, { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [picture, setPicture] = useState(null);
  const [project, setProject] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [popup, setPopup] = useState("");
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);

  const [errors, setErrors] = useState({
    email: "",
    phone: "",
    picture: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // ======================
  // Fetch employees
  // ======================
  const fetchEmployees = async () => {
    try {
      const res = await axios.get(`${API}/api/employees`);
      setEmployees(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ======================
  // Fetch projects
  // ======================
  useEffect(() => {
    axios
      .get(`${API}/api/projects`)
      .then((res) => setProjects(res.data || []))
      .catch(() => {});
    fetchEmployees();
  }, []);

  // ======================
  // Real-time checks
  // ======================
  const checkEmail = async (email) => {
    if (!email) return;
    const res = await axios.get(`${API}/api/employees/check-email`, {
      params: { email, excludeId: editId },
    });
    setErrors((e) => ({
      ...e,
      email: res.data.exists ? "❌ Email already exists" : "",
    }));
  };

  const checkPhone = async (phone) => {
    if (!phone) return;
    const res = await axios.get(`${API}/api/employees/check-phone`, {
      params: { phone, excludeId: editId },
    });
    setErrors((e) => ({
      ...e,
      phone: res.data.exists ? "❌ Phone already exists" : "",
    }));
  };

  const checkPicture = async (file) => {
    if (!file) return;
    const res = await axios.get(`${API}/api/employees/check-photo`, {
      params: {
        name: file.name,
        size: file.size,
        excludeId: editId,
      },
    });
    setErrors((e) => ({
      ...e,
      picture: res.data.exists ? "❌ Photo already exists" : "",
    }));
  };

  // ======================
  // Submit
  // ======================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Object.values(errors).some(Boolean)) {
      setPopup("Fix duplicate errors first");
      setTimeout(() => setPopup(""), 2500);
      return;
    }

    if (!formData.name || !formData.email || !formData.phone || !project) {
      setPopup("Fill all required fields");
      setTimeout(() => setPopup(""), 2500);
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("project", project);
      if (picture) data.append("picture", picture);

      if (editId) {
        await axios.put(`${API}/api/employees/${editId}`, data);
        setPopup("Employee updated!");
      } else {
        await axios.post(`${API}/api/employees`, data);
        setPopup("Employee created!");
      }

      resetForm();
      fetchEmployees();
    } catch {
      setPopup("Save failed");
    } finally {
      setLoading(false);
      setTimeout(() => setPopup(""), 2500);
    }
  };

  const handleEdit = (emp) => {
    setShowForm(true);
    setEditId(emp._id);
    setFormData({
      name: emp.name,
      email: emp.email,
      phone: emp.phone,
    });
    setProject(emp.project?._id || "");
    setPicture(null);
    setErrors({ email: "", phone: "", picture: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await axios.delete(`${API}/api/employees/${id}`);
    fetchEmployees();
  };

  const resetForm = () => {
    setShowForm(false);
    setFormData({ name: "", email: "", phone: "" });
    setProject("");
    setPicture(null);
    setEditId(null);
    setErrors({ email: "", phone: "", picture: "" });
  };

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <div className="p-6">
      {/* Popup */}
      {popup && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          <div className="px-6 py-3 rounded-lg text-white bg-blue-900 shadow">
            {popup}
          </div>
        </div>
      )}

      {/* Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-900">Employees</h2>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-900 hover:bg-blue-800
              text-white px-5 py-2 rounded-lg transition"
            >
              ➕ Add Employee
            </button>
          )}
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl mb-6 max-w-md">
            <input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter name"
              className="border px-4 py-2 w-full mb-2 rounded-lg"
            />

            <input
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                checkEmail(e.target.value);
              }}
              placeholder="Enter email"
              className="border px-4 py-2 w-full mb-1 rounded-lg"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}

            <input
              value={formData.phone}
              maxLength={10}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "");
                setFormData({ ...formData, phone: v });
                checkPhone(v);
              }}
              placeholder="Enter phone"
              className="border px-4 py-2 w-full mb-1 rounded-lg"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}

            <select
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="border px-4 py-2 w-full mb-2 rounded-lg"
            >
              <option value="">Select Project</option>
              {projects.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>

            <input
              type="file"
              onChange={(e) => {
                setPicture(e.target.files[0]);
                checkPicture(e.target.files[0]);
              }}
              className="border px-4 py-2 w-full mb-1 rounded-lg"
            />
            {errors.picture && (
              <p className="text-red-500 text-sm">{errors.picture}</p>
            )}

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSubmit}
                disabled={loading || hasErrors}
                className={`px-4 py-2 rounded-lg text-white ${
                  hasErrors ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {editId ? "Update" : "Create"}
              </button>
              <button
                onClick={resetForm}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ================= TABLE ================= */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] border-separate border-spacing-y-2">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="px-4 py-3 rounded-l-lg">#</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Picture</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3 rounded-r-lg">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp, i) => (
                <tr
                  key={emp._id}
                  className="bg-white shadow-sm hover:shadow-md transition"
                >
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3 font-medium">{emp.name}</td>
                  <td className="px-4 py-3">{emp.email}</td>
                  <td className="px-4 py-3">{emp.phone}</td>
                  <td className="px-4 py-3">{emp.project?.name || "-"}</td>
                  <td className="px-4 py-3">
                    {emp.picture && (
                      <img
                        src={`${API}/uploads/${emp.picture}`}
                        className="w-10 h-10 rounded-full mx-auto"
                      />
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(emp.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(emp)}
                        className="bg-amber-500 hover:bg-amber-600
                        text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(emp._id)}
                        className="bg-red-500 hover:bg-red-600
                        text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-gray-500">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

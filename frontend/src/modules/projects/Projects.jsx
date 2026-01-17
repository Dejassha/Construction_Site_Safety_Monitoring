import React, { useState, useEffect } from "react";

export default function Projects() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [editId, setEditId] = useState(null);

  const [popup, setPopup] = useState("");
  const [popupType, setPopupType] = useState("success");

  // =======================
  // Fetch projects
  // =======================
  const fetchProjects = async () => {
    try {
      const res = await fetch(`${API_URL}/projects`);
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // =======================
  // Create / Update project
  // =======================
  const handleSaveProject = async () => {
    if (!projectName.trim()) return;

    const method = editId ? "PUT" : "POST";
    const url = editId
      ? `${API_URL}/projects/${editId}`
      : `${API_URL}/projects`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: projectName }),
      });

      if (!res.ok) {
        setPopupType("error");
        setPopup(
          res.status === 409 ? "Project already exists" : "Server error",
        );
        setTimeout(() => setPopup(""), 3000);
        return;
      }

      setPopupType("success");
      setPopup(editId ? "Project Updated!" : "Project Created!");
      setTimeout(() => setPopup(""), 3000);

      setShowForm(false);
      setProjectName("");
      setEditId(null);
      fetchProjects();
    } catch {
      setPopupType("error");
      setPopup("Network error");
      setTimeout(() => setPopup(""), 3000);
    }
  };

  // =======================
  // Delete project
  // =======================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?"))
      return;

    try {
      const res = await fetch(`${API_URL}/projects/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        setPopupType("error");
        setPopup("Delete failed");
        setTimeout(() => setPopup(""), 3000);
        return;
      }

      setPopupType("success");
      setPopup("Project Deleted!");
      setTimeout(() => setPopup(""), 3000);
      fetchProjects();
    } catch {
      setPopupType("error");
      setPopup("Network error");
      setTimeout(() => setPopup(""), 3000);
    }
  };

  return (
    <div className="p-6">
      {/* ================= POPUP ================= */}
      {popup && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          <div
            className={`px-6 py-3 rounded-lg text-white shadow-lg
            ${popupType === "success" ? "bg-blue-900" : "bg-red-500"}`}
          >
            {popup}
          </div>
        </div>
      )}

      {/* ================= CARD ================= */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-900">Projects</h2>
          <button
            onClick={() => {
              setShowForm(true);
              setProjectName("");
              setEditId(null);
            }}
            className="bg-blue-900 hover:bg-blue-800
            text-white px-5 py-2 rounded-lg transition"
          >
            ➕ Add Project
          </button>
        </div>

        {/* ================= FORM ================= */}
        {showForm && (
          <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl mb-6 max-w-md">
            <input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Enter project name"
              className="border border-blue-300 px-4 py-2 w-full mb-4 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="flex gap-3">
              <button
                onClick={handleSaveProject}
                className="bg-blue-800 hover:bg-blue-900
                text-white px-4 py-2 rounded-lg"
              >
                {editId ? "Update" : "Create"}
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setProjectName("");
                  setEditId(null);
                }}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ================= TABLE ================= */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] border-separate border-spacing-y-2">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="px-4 py-3 rounded-l-lg text-left w-12">#</th>
                <th className="px-4 py-3 text-left">Project Name</th>
                <th className="px-4 py-3 text-left">Created At</th>
                <th className="px-4 py-3 rounded-r-lg text-center w-36">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {projects.map((p, i) => (
                <tr
                  key={p._id}
                  className="bg-white shadow-sm hover:shadow-md transition rounded-lg"
                >
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-700">
                    {p.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                    {new Date(p.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setShowForm(true);
                          setProjectName(p.name);
                          setEditId(p._id);
                        }}
                        className="bg-amber-500 hover:bg-amber-600
                        text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="bg-red-500 hover:bg-red-600
                        text-white px-3 py-1 rounded-lg text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {projects.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-gray-500">
                    No projects found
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

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/Admin/ManageStudents.css";

function ManageStudents() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    year: "",
    section: "",
    profileImage: null
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const { data } = await API.get("/admin/students");
    setStudents(data);
  };

  /* ================= HANDLE SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    if (editingId) {
      await API.put(`/admin/students/${editingId}`, formData);
      setEditingId(null);
    } else {
      await API.post("/admin/students", formData);
    }

    setForm({
      name: "",
      email: "",
      password: "",
      department: "",
      year: "",
      section: "",
      profileImage: null
    });

    fetchStudents();
  };

  /* ================= DELETE ================= */
  const deleteStudent = async (id) => {
    await API.delete(`/admin/students/${id}`);
    fetchStudents();
  };

  /* ================= EDIT ================= */
  const editStudent = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      password: "",
      department: student.department,
      year: student.year,
      section: student.section,
      profileImage: null
    });

    setEditingId(student._id);
  };

  return (
    <div className="admin-page">
      <h2>Manage Students</h2>

      {/* ================= FORM ================= */}
      <form onSubmit={handleSubmit} className="admin-form">

        <input
          type="file"
          onChange={(e) =>
            setForm({ ...form, profileImage: e.target.files[0] })
          }
        />

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {!editingId && (
          <input
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        )}

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

        <input
          placeholder="Year"
          value={form.year}
          onChange={(e) =>
            setForm({ ...form, year: e.target.value })
          }
        />

        <input
          placeholder="Section"
          value={form.section}
          onChange={(e) =>
            setForm({ ...form, section: e.target.value })
          }
        />

        <button>
          {editingId ? "Update Student" : "Create Student"}
        </button>

      </form>

      {/* ================= SEARCH + FILTER ================= */}
      <div className="filter-section">
        <input
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
        >
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>
      </div>

      {/* ================= TABLE ================= */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Year</th>
            <th>Section</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students
            .filter((st) =>
              st.name.toLowerCase().includes(search.toLowerCase())
            )
            .filter((st) =>
              filterDept ? st.department === filterDept : true
            )
            .map((st) => (
              <tr key={st._id}>

                {/* PROFILE IMAGE */}
                <td>
                  {st.profileImage ? (
                    <img
                      src={`http://localhost:5000/uploads/${st.profileImage}`}
                      width="40"
                      height="40"
                      style={{ borderRadius: "50%" }}
                      alt="profile"
                    />
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>{st.name}</td>
                <td>{st.email}</td>
                <td>{st.department}</td>
                <td>{st.year}</td>
                <td>{st.section}</td>

                <td>
                  <button
                    onClick={() =>
                      navigate(`/admin/students/${st._id}`)
                    }
                  >
                    View
                  </button>

                  <button onClick={() => editStudent(st)}>
                    Edit
                  </button>

                  <button
                    onClick={() => deleteStudent(st._id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageStudents;
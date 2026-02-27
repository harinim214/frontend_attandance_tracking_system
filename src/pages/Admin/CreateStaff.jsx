import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/Admin/CreateStaff.css";
import { useNavigate } from "react-router-dom";

function CreateStaff() {

  const [staffs, setStaffs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    profileImage: null
  });

  useEffect(() => {
    fetchStaff();
  }, []);

  /* ================= FETCH STAFF ================= */
  const fetchStaff = async () => {
    const { data } = await API.get("/admin/staff");
    setStaffs(data);
  };

  /* ================= HANDLE SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      if (editingId) {
        await API.put(`/admin/staff/${editingId}`, formData);
        setEditingId(null);
      } else {
        await API.post("/admin/staff", formData);
      }

      setForm({
        name: "",
        email: "",
        password: "",
        department: "",
        profileImage: null
      });

      fetchStaff();

    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message);
    }
  };

  /* ================= DELETE ================= */
  const deleteStaff = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this staff?");
  if (!confirmDelete) return;

  try {
    const res = await API.delete(`/admin/staff/${id}`);
    console.log("Delete response:", res.data);
    fetchStaff();
  } catch (error) {
    console.log("Delete error:", error.response?.data || error.message);
    alert(error.response?.data?.message || "Delete failed");
  }
};
  /* ================= EDIT ================= */
  const editStaff = (staff) => {
    setForm({
      name: staff.name,
      email: staff.email,
      password: "",
      department: staff.department,
      profileImage: null
    });

    setEditingId(staff._id);
  };

  return (
    <div className="admin-page">
      <h2>Manage Staff</h2>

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

        <button>
          {editingId ? "Update Staff" : "Add Staff"}
        </button>

      </form>

      {/* ================= SEARCH ================= */}
      <input
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "15px", padding: "8px", width: "300px" }}
      />

      {/* ================= TABLE ================= */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {staffs
            .filter((staff) =>
              staff.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((staff) => (
              <tr key={staff._id}>

                <td>
                  {staff.profileImage ? (
                    <img
                      src={`http://localhost:5000/uploads/${staff.profileImage}`}
                      width="40"
                      height="40"
                      style={{ borderRadius: "50%" }}
                      alt="profile"
                    />
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>{staff.name}</td>
                <td>{staff.email}</td>
                <td>{staff.department}</td>

               <td>
                <button onClick={() => navigate(`/admin/staff/${staff._id}`)}>
                  View
                </button>

                <button onClick={() => editStaff(staff)}>
                  Edit
                </button>

                <button onClick={() => deleteStaff(staff._id)}>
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

export default CreateStaff;
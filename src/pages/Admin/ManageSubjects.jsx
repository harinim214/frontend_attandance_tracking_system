import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/Admin/ManageSubjects.css";

function ManageSubjects() {

  const [subjects, setSubjects] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    subjectName: "",
    department: "",
    academicYear: "",
    semester: "",
    staffIds: []
  });

  useEffect(() => {
    fetchSubjects();
    fetchStaff();
  }, []);

  /* ================= FETCH SUBJECTS ================= */
  const fetchSubjects = async () => {
    try {
      const { data } = await API.get("/admin/subjects");
      setSubjects(data);
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= FETCH STAFF ================= */
  const fetchStaff = async () => {
    try {
      const { data } = await API.get("/admin/staff");
      setStaffList(data);
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= CREATE / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/admin/subjects/${editingId}`, form);
        setEditingId(null);
      } else {
        await API.post("/admin/subjects", form);
      }

      setForm({
        subjectName: "",
        department: "",
        academicYear: "",
        semester: "",
        staffIds: []
      });

      fetchSubjects();

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  /* ================= DELETE ================= */
  const deleteSubject = async (id) => {
    const confirmDelete = window.confirm("Delete this subject?");
    if (!confirmDelete) return;

    await API.delete(`/admin/subjects/${id}`);
    fetchSubjects();
  };

  /* ================= EDIT ================= */
  const editSubject = (subject) => {
    setForm({
      subjectName: subject.subjectName,
      department: subject.department,
      academicYear: subject.academicYear,
      semester: subject.semester,
      staffIds: subject.staffIds.map(st => st._id)
    });

    setEditingId(subject._id);
  };

  return (
    <div className="admin-page">
      <h2>Manage Subjects</h2>

      {/* ================= FORM ================= */}
      <form onSubmit={handleSubmit} className="admin-form">

        <input
          placeholder="Subject Name"
          value={form.subjectName}
          onChange={(e) =>
            setForm({ ...form, subjectName: e.target.value })
          }
        />

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

        <input
          placeholder="Academic Year (2025-2026)"
          value={form.academicYear}
          onChange={(e) =>
            setForm({ ...form, academicYear: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Semester"
          value={form.semester}
          onChange={(e) =>
            setForm({ ...form, semester: e.target.value })
          }
        />

        <select
          multiple
          value={form.staffIds}
          onChange={(e) => {
            const selected = Array.from(
              e.target.selectedOptions,
              option => option.value
            );
            setForm({ ...form, staffIds: selected });
          }}
        >
          {staffList.map((staff) => (
            <option key={staff._id} value={staff._id}>
              {staff.name} ({staff.department})
            </option>
          ))}
        </select>

        <button>
          {editingId ? "Update Subject" : "Create Subject"}
        </button>

      </form>

      {/* ================= TABLE ================= */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Department</th>
            <th>Academic Year</th>
            <th>Semester</th>
            <th>Assigned Staff</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {subjects.map((sub) => (
            <tr key={sub._id}>

              <td>{sub.subjectName}</td>
              <td>{sub.department}</td>
              <td>{sub.academicYear}</td>
              <td>Sem {sub.semester}</td>

              <td>
                {sub.staffIds && sub.staffIds.length > 0
                  ? sub.staffIds.map((st) => st.name).join(", ")
                  : "Not Assigned"}
              </td>

              <td>
                <button onClick={() => editSubject(sub)}>
                  Edit
                </button>

                <button onClick={() => deleteSubject(sub._id)}>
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

export default ManageSubjects;
import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/Admin/ManageTimetable.css";

function ManageTimetable() {

  const [subjects, setSubjects] = useState([]);
  const [staff, setStaff] = useState([]);
  const [timetable, setTimetable] = useState([]);

  const [form, setForm] = useState({
    subjectId: "",
    staffId: "",
    department: "",
    semester: "",
    academicYear: "",
    day: "",
    timeSlot: "",
    room: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const subjectsRes = await API.get("/admin/subjects");
    const staffRes = await API.get("/admin/staff");
    const timetableRes = await API.get("/timetable");

    setSubjects(subjectsRes.data);
    setStaff(staffRes.data);
    setTimetable(timetableRes.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/timetable", form);

    setForm({
      subjectId: "",
      staffId: "",
      department: "",
      semester: "",
      academicYear: "",
      day: "",
      timeSlot: "",
      room: ""
    });

    fetchData();
  };

  return (
    <div className="admin-page">
      <h2>Manage Timetable</h2>

      <form onSubmit={handleSubmit} className="admin-form">

        <select
          value={form.subjectId}
          onChange={(e) =>
            setForm({ ...form, subjectId: e.target.value })
          }
        >
          <option value="">Select Subject</option>
          {subjects.map(sub => (
            <option key={sub._id} value={sub._id}>
              {sub.subjectName}
            </option>
          ))}
        </select>

        <select
          value={form.staffId}
          onChange={(e) =>
            setForm({ ...form, staffId: e.target.value })
          }
        >
          <option value="">Select Staff</option>
          {staff.map(st => (
            <option key={st._id} value={st._id}>
              {st.name}
            </option>
          ))}
        </select>

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

        <input
          placeholder="Semester"
          value={form.semester}
          onChange={(e) =>
            setForm({ ...form, semester: e.target.value })
          }
        />

        <input
          placeholder="Academic Year"
          value={form.academicYear}
          onChange={(e) =>
            setForm({ ...form, academicYear: e.target.value })
          }
        />

        <input
          placeholder="Day (Monday)"
          value={form.day}
          onChange={(e) =>
            setForm({ ...form, day: e.target.value })
          }
        />

        <input
          placeholder="Time Slot (9:00-10:00)"
          value={form.timeSlot}
          onChange={(e) =>
            setForm({ ...form, timeSlot: e.target.value })
          }
        />

        <input
          placeholder="Room"
          value={form.room}
          onChange={(e) =>
            setForm({ ...form, room: e.target.value })
          }
        />

        <button>Create Slot</button>

      </form>

      <h3>Timetable</h3>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Staff</th>
            <th>Day</th>
            <th>Time</th>
            <th>Room</th>
          </tr>
        </thead>
        <tbody>
          {timetable.map(slot => (
            <tr key={slot._id}>
              <td>{slot.subjectId?.subjectName}</td>
              <td>{slot.staffId?.name}</td>
              <td>{slot.day}</td>
              <td>{slot.timeSlot}</td>
              <td>{slot.room}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default ManageTimetable;
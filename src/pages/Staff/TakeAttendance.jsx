import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/Staff/TakeAttendance.css";


function TakeAttendance() {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [session, setSession] = useState("FN");

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const { data } = await API.get("/staff/my-subjects");
      setSubjects(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchStudents = async (subjectId) => {
    try {
      const { data } = await API.get(
        `/staff/students-by-subject?subjectId=${subjectId}`
      );
      setStudents(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubjectChange = (e) => {
    const id = e.target.value;
    setSelectedSubject(id);
    fetchStudents(id);
  };

  const markAttendance = async (studentId, status) => {
    try {
      await API.post("/staff/add-attendance", {
        studentId,
        subjectId: selectedSubject,
        status,
        session
      });

      alert("Attendance saved");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="attendance-page">
  <h2 className="attendance-title">Take Attendance</h2>

      <div className="attendance-controls">
        {/* Subject Dropdown */}
        <select
          className="attendance-select"
          value={selectedSubject}
          onChange={handleSubjectChange}
        >
          <option value="">Select Subject</option>
          {subjects.map((sub) => (
            <option key={sub._id} value={sub._id}>
              {sub.subjectName}
            </option>
          ))}
        </select>

        {/* Session Dropdown */}
        <select
          className="attendance-select session-select"
          value={session}
          onChange={(e) => setSession(e.target.value)}
        >
          <option value="FN">FN</option>
          <option value="AN">AN</option>
        </select>
      </div>

      {students.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Present</th>
              <th>Absent</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>
                  <button
                    onClick={() => markAttendance(student._id, "present")}
                  >
                    Present
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => markAttendance(student._id, "absent")}
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedSubject && students.length === 0 && (
        <p>No students found for this subject.</p>
      )}
    </div>
  );
}

export default TakeAttendance;
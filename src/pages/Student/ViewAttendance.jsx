import { useEffect, useState } from "react";
import API from "../../services/api";

function ViewAttendance() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const { data } = await API.get("/student/dashboard");
      setAttendance(data.attendance);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="admin-page">
      <h2>My Attendance Records</h2>

      {attendance.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Subject</th>
              <th>Session</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record) => (
              <tr key={record._id}>
                <td>{record.date}</td>
                <td>{record.subjectId?.subjectName}</td>
                <td>{record.session}</td>
                <td
                  className={
                    record.status === "present"
                      ? "present"
                      : "absent"
                  }
                >
                  {record.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewAttendance;
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/Admin/StudentDetails.css";

function StudentDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      const res = await API.get(`/admin/students/${id}`);
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!data) return <h3>Loading...</h3>;

  const { student, attendance, summary } = data;

  return (
    <div className="admin-page">

      <button
        className="back-btn"
        onClick={() => navigate("/admin/manage-students")}
      >
        ← Back
      </button>

      <h2>Student Details</h2>

      {/* PROFILE CARD */}
      <div className="student-profile">

        <div className="profile-image">
          {student.profileImage ? (
            <img
              src={`http://localhost:5000/uploads/${student.profileImage}`}
              alt="profile"
            />
          ) : (
            <div className="no-image">No Image</div>
          )}
        </div>

        <div className="profile-info">
          <h3>{student.name}</h3>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Department:</strong> {student.department}</p>
          <p><strong>Year:</strong> {student.year}</p>
          <p><strong>Section:</strong> {student.section}</p>
        </div>

      </div>

      {/* ATTENDANCE SUMMARY */}
      <div className="attendance-summary">

        <div className="summary-card">
          <h3>{summary.percentage}%</h3>
          <p>Attendance</p>
        </div>

        <div className="summary-card">
          <h3>{summary.present}</h3>
          <p>Present</p>
        </div>

        <div className="summary-card">
          <h3>{summary.absent}</h3>
          <p>Absent</p>
        </div>

      </div>

      {summary.percentage < 75 && (
        <p className="warning">
          ⚠ Attendance below 75%
        </p>
      )}

      {/* ATTENDANCE TABLE */}
      <h3>Attendance Records</h3>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Subject</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((record) => (
            <tr key={record._id}>
              <td>{record.date}</td>
              <td>{record.subjectId?.subjectName}</td>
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

    </div>
  );
}

export default StudentDetails;
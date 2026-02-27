import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/Student/StudentDashboard.css";

function StudentDashboard() {
  const [summary, setSummary] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const { data } = await API.get("/student/dashboard");
      setSummary(data.summary);
    } catch (error) {
      console.error(error);
    }
  };

  if (!summary) return <h3>Loading...</h3>;

  return (
    <div className="admin-page">
      <h2>Student Dashboard</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>{summary.percentage}%</h3>
          <p>Attendance</p>
        </div>

        <div className="dashboard-card">
          <h3>{summary.present}</h3>
          <p>Present</p>
        </div>

        <div className="dashboard-card">
          <h3>{summary.absent}</h3>
          <p>Absent</p>
        </div>
      </div>

      <button
        className="view-attendance-btn"
        onClick={() => navigate("/student/view-attendance")}
      >
        View Full Attendance
      </button>
    </div>
  );
}

export default StudentDashboard;
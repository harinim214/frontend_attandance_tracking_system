import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/Staff/StaffDashboard.css";



function StaffDashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    const res = await API.get("/staff/dashboard");
    setData(res.data);
  };

  if (!data) return <h3>Loading...</h3>;

  return (
    <div className="staff-dashboard">
      <h2>Staff Dashboard</h2>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>{data.subjectCount}</h3>
          <p>Assigned Subjects</p>
        </div>

        <div className="dashboard-card">
          <h3>{data.totalStudents}</h3>
          <p>Total Students</p>
        </div>

        <div className="dashboard-card highlight">
          <h3>{data.todayAttendance}</h3>
          <p>Today's Attendance Taken</p>
        </div>

      </div>

      <button
        className="attendance-btn"
        onClick={() => navigate("/staff/attendance")}
      >
        Take Attendance
      </button>
    </div>
  );
}

export default StaffDashboard;
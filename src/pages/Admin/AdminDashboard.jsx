import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/Admin/AdminDashboard.css";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    const res = await API.get("/admin/dashboard");
    setData(res.data);
  };

  if (!data) return <h3>Loading...</h3>;

  return (
    <div className="admin-dashboard">
      <h2 className="dashboard-title">Admin Dashboard</h2>

      <div className="dashboard-cards">

        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/admin/staff")}
        >
          <h3>{data.staffCount}</h3>
          <p>Total Staff</p>
        </div>

        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/admin/students")}
        >
          <h3>{data.studentCount}</h3>
          <p>Total Students</p>
        </div>

        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/admin/subjects")}
        >
          <h3>{data.subjectCount}</h3>
          <p>Total Subjects</p>
        </div>

        <div
          className="dashboard-card highlight clickable"
          onClick={() => navigate("/admin/reports")}
        >
          <h3>{data.todayAttendance}</h3>
          <p>Today's Attendance Records</p>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
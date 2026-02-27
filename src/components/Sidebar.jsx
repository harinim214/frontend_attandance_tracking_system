import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/components/Sidebar.css";

function Sidebar() {
  const { user } = useContext(AuthContext);

  return (
    <div className="sidebar">

      {user?.role === "admin" && (
        <>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/staff">Create Staff</Link>
          <Link to="/admin/students">Manage Students</Link>
          <Link to="/admin/subjects">Manage Subjects</Link>
          <Link to="/admin/reports">Reports</Link>
        </>
      )}

     {user?.role === "staff" && (
        <>
          <Link to="/staff/dashboard">Dashboard</Link>
          <Link to="/staff/my-subjects">My Subjects</Link>
          <Link to="/staff/attendance">Take Attendance</Link>
          <Link to="/staff/approvals">Approvals</Link>
        </>
      )}

      {user?.role === "student" && (
        <>
          <Link to="/student/dashboard">Dashboard</Link>
        </>
      )}

    </div>
  );
}

export default Sidebar;
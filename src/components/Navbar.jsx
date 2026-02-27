import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/components/Navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <h2>Attendance System</h2>
      {user && (
        <div>
          <span>{user.role.toUpperCase()}</span>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default Navbar;
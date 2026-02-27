import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import StaffDetails from "./pages/Admin/StaffDetails";
import StudentDetails from "./pages/Admin/StudentDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import StaffDashboard from "./pages/Staff/StaffDashboard";
import StudentDashboard from "./pages/Student/StudentDashboard";
import CreateStaff from "./pages/Admin/CreateStaff";
import ManageStudents from "./pages/Admin/ManageStudents";
import ManageSubjects from "./pages/Admin/ManageSubjects";
import Reports from "./pages/Admin/Reports";
import MySubjects from "./pages/Staff/MySubjects";
import TakeAttendance from "./pages/Staff/TakeAttendance";
import Approvals from "./pages/Staff/Approvals";
import ViewAttendance from "./pages/Student/ViewAttendance";
import "./styles/components/Layout.css";

function AppLayout() {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!isAuthPage && user && (
        <div className="layout">
          <Sidebar />
          <div className="main-section">
            <Navbar />
            <div className="page-content">
              <AppRoutes />
            </div>
          </div>
        </div>
      )}

      {(isAuthPage || !user) && <AppRoutes />}
    </>
  );
}

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ADMIN */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/staff"
        element={
          <ProtectedRoute role="admin">
            <CreateStaff />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/staff/:id"
        element={
          <ProtectedRoute role="admin">
            <StaffDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/students"
        element={
          <ProtectedRoute role="admin">
            <ManageStudents />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/students/:id"
        element={
          <ProtectedRoute role="admin">
            <StudentDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/subjects"
        element={
          <ProtectedRoute role="admin">
            <ManageSubjects />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute role="admin">
            <Reports />
          </ProtectedRoute>
        }
      />

      {/* STAFF */}
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute role="staff">
            <StaffDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/my-subjects"
        element={
          <ProtectedRoute role="staff">
            <MySubjects />
          </ProtectedRoute>
        }
      />

      <Route
        path="/staff/attendance"
        element={
          <ProtectedRoute role="staff">
            <TakeAttendance />
          </ProtectedRoute>
        }
      />

      <Route
        path="/staff/approvals"
        element={
          <ProtectedRoute role="staff">
            <Approvals />
          </ProtectedRoute>
        }
      />

      {/* STUDENT */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
      path="/student/view-attendance"
      element={
        <ProtectedRoute role="student">
          <ViewAttendance />
        </ProtectedRoute>
      }
    />

    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppLayout />
      </Router>
    </AuthProvider>
  );
}

export default App;
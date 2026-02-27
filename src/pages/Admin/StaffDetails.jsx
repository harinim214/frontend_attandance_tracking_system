import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../services/api";
import "../../styles/Admin/StaffDetails.css";

function StaffDetails() {

  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    const res = await API.get(`/admin/staff/${id}`);
    setData(res.data);
  };

  if (!data) return <h3>Loading...</h3>;

  return (
    <div className="staff-details">

      {/* PROFILE SECTION */}
      <div className="profile-card">

        <img
          src={
            data.staff.profileImage
              ? `http://localhost:5000/uploads/${data.staff.profileImage}`
              : "https://via.placeholder.com/120"
          }
          alt="profile"
        />

        <h2>{data.staff.name}</h2>
        <p>Email: {data.staff.email}</p>
        <p>Department: {data.staff.department}</p>
        <p>Total Subjects: {data.totalSubjects}</p>

      </div>

      {/* SUBJECT LIST */}
      <div className="subjects-section">
        <h3>Assigned Subjects</h3>

        {data.subjects.length === 0 ? (
          <p>No subjects assigned</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Subject Name</th>
                <th>Department</th>
              </tr>
            </thead>

            <tbody>
              {data.subjects.map((sub) => (
                <tr key={sub._id}>
                  <td>{sub.subjectName}</td>
                  <td>{sub.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>

    </div>
  );
}

export default StaffDetails;
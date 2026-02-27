import { useEffect, useState } from "react";
import API from "../../services/api";

function Approvals() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchApprovals();
  }, []);

  const fetchApprovals = async () => {
    try {
     const today = new Date();
      const month = today.getMonth() + 1;
      const year = today.getFullYear();

    const { data } = await API.get(
  `/staff/monthly-report?month=${month}&year=${year}`
);
      setRecords(data);
    } catch (error) {
      console.error(error);
    }
  };

  const approve = async (id) => {
    try {
      await API.put(`/staff/approve/${id}`);
      fetchApprovals();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="admin-page">
      <h2>Attendance Approvals</h2>

      {records.length === 0 ? (
        <p>No records available.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec) => (
              <tr key={rec._id}>
                <td>{rec.studentId?.name}</td>
                <td>{rec.status}</td>
                <td>
                  {rec.approved !== "approved" && (
                    <button onClick={() => approve(rec._id)}>
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Approvals;
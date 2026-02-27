import { useState } from "react";
import API from "../../services/api";
import "../../styles/Admin/Reports.css";

function Reports() {

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [report, setReport] = useState(null);

  const generateReport = async () => {
    try {
      const { data } = await API.get("/admin/reports", {
        params: { startDate, endDate }
      });
      setReport(data);
    } catch (error) {
      alert("Failed to generate report");
    }
  };

  return (
    <div className="admin-page">
      <h2>Attendance Reports</h2>

      <div className="report-filters">
        <input type="date" value={startDate}
          onChange={(e) => setStartDate(e.target.value)} />

        <input type="date" value={endDate}
          onChange={(e) => setEndDate(e.target.value)} />

        <button onClick={generateReport}>
          Generate Report
        </button>
      </div>

      {report && (
        <div className="report-summary">

          <div className="summary-card">
            <h3>{report.totalRecords}</h3>
            <p>Total Records</p>
          </div>

          <div className="summary-card present">
            <h3>{report.present}</h3>
            <p>Present</p>
          </div>

          <div className="summary-card absent">
            <h3>{report.absent}</h3>
            <p>Absent</p>
          </div>

          <div className="summary-card">
            <h3>{report.percentage}%</h3>
            <p>Attendance %</p>
          </div>

        </div>
      )}

      {report && (
        <div className="dept-report">
          <h3>Department Summary</h3>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Present</th>
                <th>Absent</th>
              </tr>
            </thead>

            <tbody>
              {Object.entries(report.deptSummary).map(([dept, data]) => (
                <tr key={dept}>
                  <td>{dept}</td>
                  <td>{data.present}</td>
                  <td>{data.absent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default Reports;
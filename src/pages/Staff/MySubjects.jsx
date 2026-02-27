import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/Staff/MySubjects.css";

function MySubjects() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const { data } = await API.get("/staff/my-subjects");
      setSubjects(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
   <div className="my-subjects-page">
    <h2 className="my-subjects-title">My Subjects</h2>


      {subjects.length === 0 ? (
       <div className="empty-message">
        No subjects assigned yet.
      </div>
      ) : (
        <table className="my-subjects-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Academic Year</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub) => (
              <tr key={sub._id}>
                <td>{sub.subjectName}</td>
                <td>{sub.department}</td>
                <td>{sub.semester}</td>
                <td>{sub.academicYear}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MySubjects;
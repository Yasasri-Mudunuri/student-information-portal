import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/students/students"
    );

    setStudents(res.data);
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {students.map((student) => (
        <div key={student._id}>
          <h4>{student.name}</h4>
          <p>{student.email}</p>
          <p>{student.course}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
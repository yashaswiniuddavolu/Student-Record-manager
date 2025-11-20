import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [searchId, setSearchId] = useState("");
  const [foundStudent, setFoundStudent] = useState(null);

  // Fetch all students
  const loadStudents = async () => {
    const res = await axios.get("http://localhost:5000/students");
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // Add student
  const addStudent = async () => {
    const res = await axios.post("http://localhost:5000/students", {
      name,
      marks: Number(marks),
    });

    alert("Student Added!");
    loadStudents();
  };

  // Get student by ID
  const searchStudent = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/students/${searchId}`
      );
      setFoundStudent(res.data);
    } catch {
      setFoundStudent({ error: "Student Not Found" });
    }
  };

  return (
    <div className="app">
      <h1>Student Record Manager</h1>

      <div className="section">
        <h2>Add Student</h2>
        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Marks"
          type="number"
          onChange={(e) => setMarks(e.target.value)}
        />
        <button onClick={addStudent}>Add</button>
      </div>

      <div className="section">
        <h2>All Students</h2>
        <ul>
          {students.map((s) => (
            <li key={s.id}>{s.id}. {s.name} — {s.marks}</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h2>Find Student by ID</h2>
        <input
          type="number"
          placeholder="Enter ID"
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button onClick={searchStudent}>Search</button>

        {foundStudent && (
          <div style={{ marginTop: "10px" }}>
            {foundStudent.error ? (
              <p className="error">{foundStudent.error}</p>
            ) : (
              <p>
                <strong>ID:</strong> {foundStudent.id} <br />
                <strong>Name:</strong> {foundStudent.name} <br />
                <strong>Marks:</strong> {foundStudent.marks}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

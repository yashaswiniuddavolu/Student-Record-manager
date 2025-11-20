const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory students
let students = [
  { id: 1, name: "Amit", marks: 85 }
];

// 1. GET /students → Return all students
app.get("/students", (req, res) => {
  res.json(students);
});

// 2. POST /students → Add new student
app.post("/students", (req, res) => {
  const { name, marks } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    marks
  };

  students.push(newStudent);
  res.json(newStudent);
});

// 3. GET /students/:id → Get student by ID
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

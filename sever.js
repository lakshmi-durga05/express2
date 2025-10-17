const express = require('express');
const app = express();
const PORT = 4000;

app.use(express.json());

let students = [
  { id: 1, name: 'Anjali', email: 'anjali@example.com' },
  { id: 2, name: 'Rahul', email: 'rahul@example.com' }
];

app.get('/api/students', (req, res) => {
  res.json(students);
});

app.get('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);
  if (student) {
    res.json(student);
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

app.post('/api/students', (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    email: req.body.email
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { id, ...req.body };
    res.json(students[index]);
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

app.patch('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);
  if (student) {
    Object.assign(student, req.body);
    res.json(student);
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

app.delete('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    const deletedStudent = students.splice(index, 1);
    res.json({ message: 'Student deleted', deletedStudent });
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

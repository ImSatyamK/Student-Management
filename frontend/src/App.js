import { useEffect, useState } from "react";
import "./App.css";

const API = 'http://localhost:8000/students';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    marks: ""
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const loadStudents = async () => {
    try {
      const response = await fetch(API);
      if (!response.ok) {
        throw new Error('API did not connect');
      }
      setStudents(await response.json());
      setError('');
    }
    catch (err) {
      setError(err.message);
    }
  };
  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    // e.preventDefault();
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(editId ? `${API}/${editId}` : API,
        {
          method: editId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Data not saved');
      }

      setForm({
        name: "",
        email: "",
        course: "",
        marks: ""
      });

      setEditId(null);
      await loadStudents();
    }
    catch (err) {
      setError(err.message);
    }
  };

  const editStudent = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      marks: student.marks
    });

    setEditId(student._id);
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Deletion of student data failed');

      await loadStudents();
    }
    catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <div className="container">
        <h1>Student management system</h1>
      </div>
      <div className="card">
        <h2>{editId ? "Edit student" : "Add student"}</h2>
        <form onSubmit={handleSubmit}>
          <label>Name: </label>
          <input type="text" placeholder="Enter your name"  name="name" value={form.name} onChange={handleChange} required/><br/>
          <label>Email: </label>
          <input type="email" placeholder="Enter your email" name="email" value={form.email} onChange={handleChange} required/><br/>
          <label>Course: </label>
          <input type="text" placeholder="Enter your course" name="course" value={form.course} onChange={handleChange} required/><br/>
          <label>Marks: </label>
          <input type="number" placeholder="Enter your marks" name="marks" value={form.marks} onChange={handleChange} required/><br/>
          <button type="submit">{editId ? "Update Student" : "Add Student"}</button>
        </form>
      </div>
      {error && <p className="error-para">{error}</p>}
      <div className="card">
        <h2>Student Record ({students.length})</h2>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student)=>(
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.marks}</td>
                <td>
                  <button className="edit" onClick={()=>editStudent(student)}>Edit</button>
                  <button className="delete" onClick={()=>deleteStudent(student._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td colSpan="4">No Students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );

};

export default App;

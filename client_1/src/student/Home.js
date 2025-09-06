// src/components/Home.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    id: "",
    name: "",
    age: "",
    major: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:3001/students");
      setStudents(res.data);
    } catch (err) {
      setStatus("❌ Failed to fetch students");
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit new student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3001/students", {
        id: form.id,
        name: form.name,
        age: Number(form.age),
        major: form.major,
      });
      setStatus("✅ Student added successfully");
      setForm({ id: "", name: "", age: "", major: "" });
      setShowForm(false);
      fetchStudents(); // Refresh list
    } catch (err) {
      setStatus(
        `❌ Failed to add student: ${err.response?.data?.error || err.message}`
      );
    }
  };
  return (
    <div>
      <h2>📋 Student List</h2>
      <button
        onClick={() => setShowForm(!showForm)}
        style={{ marginBottom: "1rem" }}
      >
        {showForm ? "❌ Cancel" : "➕ Add New Student"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
          <input
            name="id"
            value={form.id}
            onChange={handleChange}
            placeholder="Student ID"
            required
          />
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            required
          />
          <input
            name="age"
            type="number"
            value={form.age}
            onChange={handleChange}
            placeholder="Age"
            required
          />
          <input
            name="major"
            value={form.major}
            onChange={handleChange}
            placeholder="Major"
            required
          />
          <button type="submit">💾 Save</button>
        </form>
      )}
      {status && <p style={{ color: "red" }}>{status}</p>}
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>
                  <Link to={`/students/${student.id}`}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;

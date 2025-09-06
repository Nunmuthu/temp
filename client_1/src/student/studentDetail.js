// src/components/StudentDetail.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/students/${id}`);
        setStudent(res.data);
      } catch (err) {
        setStatus('Student not found or failed to fetch');
      }
    };

    fetchStudent();
  }, [id]);

  return (
    <div>
      <h2>🎓 Student Details</h2>
      {status && <p style={{ color: 'red' }}>{status}</p>}
      {student ? (
        <div>
          <p><strong>ID:</strong> {student.id}</p>
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Age:</strong> {student.age}</p>
          <p><strong>Major:</strong> {student.major}</p>
        </div>
      ) : (
        !status && <p>Loading...</p>
      )}

      <Link to="/students" style={{ display: 'inline-block', marginTop: '1rem' }}>← Back to student list</Link>
    </div>
  );
}

export default StudentDetail;

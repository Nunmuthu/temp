// src/components/AppHome.js
import React from 'react';
import { Link } from 'react-router-dom';

function AppHome() {
  return (
    <div style={{ padding: '1.5rem', fontFamily: 'Arial' }}>
      <h1>🏠 Welcome to the React Full Stack Demo</h1>
      <p>This is a demo application showcasing different frontend and backend operations using React, Express, and MongoDB.</p>
      
      <h2>🔗 Available Modules:</h2>
      <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
        <li>
          <Link to="/counter">🔢 <strong>Item Counter</strong></Link><br />
          <small>Demonstrates React's <code>useEffect</code> hook with cleanup, increase/decrease counter</small>
        </li><br/>

        <li>
          <Link to="/users-async">👥 <strong>Users (Async/Await)</strong></Link><br />
          <small>Fetches users using <code>async/await</code> with fetch API</small>
        </li><br/>

        <li>
          <Link to="/users-axios">🧑‍💻 <strong>Users (Axios)</strong></Link><br />
          <small>Fetches users using <code>Axios</code> library</small>
        </li><br/>

        <li>
          <Link to="/users-fetch">🌐 <strong>Users (Fetch)</strong></Link><br />
          <small>Fetches users using raw <code>fetch</code> API</small>
        </li><br/>

        <li>
          <Link to="/users-xml">🛰️ <strong>Users (XMLHttpRequest)</strong></Link><br />
          <small>Fetches users using old <code>XMLHttpRequest</code> method</small>
        </li><br/>

        <li>
          <Link to="/products">📦 <strong>Products</strong></Link><br />
          <small>CRUD operations on products stored in MongoDB</small>
        </li><br/>

        <li>
          <Link to="/students">🎓 <strong>Students</strong></Link><br />
          <small>CRUD app for managing students (id, name, age, major)</small>
        </li><br/>

        <li>
          <Link to="/books">📚 <strong>Books</strong></Link><br />
          <small>Manage book records (title, author, year) via REST API</small>
        </li>
      </ul>
    </div>
  );
}

export default AppHome;

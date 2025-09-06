import "./App.css";

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Books from "./books/books";
import ItemCounter from "./item-counter/item-counter";
import UsersTableAsync from "./rest-api-calls/call-async-fetch";
import UsersTableAxios from "./rest-api-calls/call-axios";
import UsersTableFetch from "./rest-api-calls/call-fetch";
import UsersTableXML from "./rest-api-calls/call-xml-http-req";
import Products from "./products/products";
import StudentDetail from "./student/studentDetail";
import Home from "./student/Home";
import AppHome from "./app-home";

function App() {
  return (
    <main className="App">
      {/* <ItemCounter />
      <UsersTableAsync />
      <UsersTableAxios />
      <UsersTableFetch />
      <UsersTableXML />
      <Products />
      <Home />
      <Books /> */}
      <Router>
        <nav className="navbar">
          <ul>
            <li>
              <Link to="/">🏠Home</Link>
            </li>
            <li>
              <Link to="/counter">🔢Item Counter</Link>
            </li>
            <li>
              <Link to="/users-async">👥Users (Async/Await)</Link>
            </li>
            <li>
              <Link to="/users-axios">🧑‍💻Users (Axios)</Link>
            </li>
            <li>
              <Link to="/users-fetch">🌐Users (Fetch)</Link>
            </li>
            <li>
              <Link to="/users-xml">🛰️Users (XMLHttpRequest)</Link>
            </li>
            <li>
              <Link to="/products">📦Products</Link>
            </li>
            <li>
              <Link to="/students">🎓 Students</Link>
            </li>
            <li>
              <Link to="/books">📚 Books</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<AppHome />} />
          <Route path="/counter" element={<ItemCounter />} />
          <Route path="/users-async" element={<UsersTableAsync />} />
          <Route path="/users-axios" element={<UsersTableAxios />} />
          <Route path="/users-fetch" element={<UsersTableFetch />} />
          <Route path="/users-xml" element={<UsersTableXML />} />
          <Route path="/products" element={<Products />} />
          <Route path="/students" element={<Home />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/books" element={<Books />} />
        </Routes>
      </Router>
      <footer style={{ marginTop: "2rem", textAlign: "center" }}>
        <a
          href="https://github.com/Nunmuthu"
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginRight: '1rem' }}
        >
          🐙 GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/nunmuthu"
          target="_blank"
          rel="noopener noreferrer"
        >
          🔗 LinkedIn
        </a>
      </footer>
    </main>
  );
}

export default App;

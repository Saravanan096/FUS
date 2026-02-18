import React, { useEffect, useRef, useState } from "react";
import { useNavigate, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Login from "./Login";
import Register from "./Register";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const uploadRef = useRef(null);
  const searchRef = useRef(null);

  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  // upload
  const [file, setFile] = useState(null);
  const [uploadMsg, setUploadMsg] = useState("");

  // search
  const [searchUser, setSearchUser] = useState("");
  const [files, setFiles] = useState([]);

  /* 🔄 Sync login instantly */
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, [location.pathname]);

  /* 🚪 Logout */
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setOpen(false);
  };

  /* 📤 Scroll */
  const scrollToUpload = () => {
    uploadRef.current?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const scrollToSearch = () => {
    searchRef.current?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  /* 📁 File Select */
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    const allowed = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowed.includes(selected.type)) {
      setUploadMsg("Only PDF and DOCX files allowed");
      setFile(null);
      return;
    }

    setFile(selected);
    setUploadMsg("");
  };

  /* ⬆ Upload to backend */
  const handleUpload = async () => {
    if (!file) {
      setUploadMsg("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("username", user.username);

    try {
     const res = await fetch("https://backend-27qv.onrender.com/api/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      setUploadMsg(data.message || "Upload successful");
      setFile(null);
    } catch (err) {
      setUploadMsg("Server not responding");
    }
  };

  /* 🔍 Search files */
  const searchFiles = async () => {
    if (!searchUser.trim()) return;

    try {
      const res = await fetch(
  `https://backend-27qv.onrender.com/api/files/${searchUser}`
);

      const data = await res.json();
      setFiles(data);
    } catch {
      setFiles([]);
    }
  };

  /* ================= HOME ================= */
  const homeContent = (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <span className="logo-text">FILE UPLOAD SYSTEM</span>

        {!user ? (
          <div className="nav-actions">
            <button className="nav-btn" onClick={() => navigate("/login")}>
              Sign In
            </button>
            <button
              className="nav-btn signup"
              onClick={() => navigate("/register")}
            >
              Sign Up
            </button>
          </div>
        ) : (
          <div className="nav-actions">
            <button className="nav-btn" onClick={() => setOpen(!open)}>
              👤 {user.username}
            </button>

            {open && (
              <div className="dropdown">
                <p onClick={scrollToUpload}>📤 Upload</p>
                <p onClick={scrollToSearch}>🔍 Search</p>
                <p onClick={logout}>🚪 Logout</p>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        className="hero"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url('/images/bg.jpg')"
        }}
      >
        <div className="hero-content">
          <h1>
            Simple & Secure <br />
            <span>File Upload System</span>
          </h1>

          <p>Upload, manage, search and download files securely.</p>

          <div className="steps">
            <h3>How It Works</h3>
            <ol>
              <li>Create account</li>
              <li>Login securely</li>
              <li>Upload PDF / DOCX</li>
              <li>Search & download</li>
            </ol>
          </div>

          {!user ? (
            <button className="hero-btn" onClick={() => navigate("/login")}>
              Get Started
            </button>
          ) : (
            <div className="btn-row">
              <button className="hero-btn" onClick={scrollToUpload}>
                Upload
              </button>
              <button className="hero-btn" onClick={scrollToSearch}>
                Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* UPLOAD */}
      {user && (
        <section className="upload-section" ref={uploadRef}>
          <div className="upload-card">
            <h2>Upload File</h2>
            <p>PDF / DOCX only</p>

            <input type="file" accept=".pdf,.docx" onChange={handleFileChange} />

            <button className="hero-btn" onClick={handleUpload}>
              Upload
            </button>

            {uploadMsg && <p className="upload-msg">{uploadMsg}</p>}
          </div>
        </section>
      )}

      {/* SEARCH */}
      {user && (
        <section className="search-section" ref={searchRef}>
          <div className="upload-card">
            <h2>Search User Files</h2>

            <input
              placeholder="Enter username"
              value={searchUser}
              onChange={(e) => setSearchUser(e.target.value)}
            />

            <button className="hero-btn" onClick={searchFiles}>
              Search
            </button>

            {files.map((file) => (
              <div key={file._id} className="file-card">
                <p>{file.originalName}</p>
                <a
                  href={`https://backend-27qv.onrender.com${file.path}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download
                </a>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );

  /* ================= ROUTES ================= */
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={homeContent} />
      <Route
        path="/login"
        element={
          <div className="page slide-right">
            <Login />
          </div>
        }
      />
      <Route
        path="/register"
        element={
          <div className="page slide-up">
            <Register />
          </div>
        }
      />
    </Routes>
  );
}

export default App;

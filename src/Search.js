import React, { useState } from "react";
import "./Search.css";

function Search() {
  const [username, setUsername] = useState("");
  const [files, setFiles] = useState([]);

  const searchFiles = async () => {
    if (!username) return;

    const res = await fetch(
      `https://backend-27qv.onrender.com/api/files/${username}`
    );
    const data = await res.json();
    setFiles(data);
  };

  return (
    <div className="search-section">
      <div className="search-card">
        <h2>Search User Files</h2>
        <p>Enter username to view uploaded documents</p>

        <input
  type="text"
  placeholder="Enter username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>

        <button className="search-btn" onClick={searchFiles}>
          Search Files
        </button>

        <div className="file-list">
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
      </div>
    </div>
  );
}

export default Search;

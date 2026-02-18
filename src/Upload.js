import React, { useState } from "react";
import "./Upload.css";

function Upload({ user }) {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMsg("Please select a file before uploading");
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
      setMsg(data.message || "File uploaded successfully");
    } catch (error) {
      setMsg("Upload failed. Please try again.");
    }
  };

  return (
    <div className="upload-section">
      <div className="upload-card">
        <h2>Upload Your File</h2>
        <p>Supported formats: PDF, DOCX</p>

        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="upload-btn" onClick={handleUpload}>
          Upload File
        </button>

        {msg && <p className="info-text">{msg}</p>}
      </div>
    </div>
  );
}

export default Upload;

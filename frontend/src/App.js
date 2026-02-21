import React, { useState } from "react";

function App() {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadFiles = async () => {
    if (!resume || !jd) {
      alert("Please upload both Resume and Job Description");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jd", jd);

    const response = await fetch("http://127.0.0.1:8000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setAnalysis(data);
    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>📄 Resume Screening Tool (RAG)</h1>

      <p>Upload Resume (PDF)</p>
      <input type="file" onChange={(e) => setResume(e.target.files[0])} />

      <p style={{ marginTop: "20px" }}>Upload Job Description (PDF)</p>
      <input type="file" onChange={(e) => setJd(e.target.files[0])} />

      <br /><br />
      <button onClick={uploadFiles}>Upload & Analyze</button>

      {loading && <p>Analyzing resume...</p>}

      {analysis && (
        <div style={{ marginTop: "30px", borderTop: "1px solid #ccc", paddingTop: "20px" }}>
          <h2>📊 Analysis Report</h2>
          <p><strong>Match Score:</strong> {analysis.match_score}%</p>
          <p><strong>Strengths:</strong> {analysis.strengths}</p>
          <p><strong>Gaps:</strong> {analysis.gaps}</p>
        </div>
      )}
    </div>
  );
}

export default App;
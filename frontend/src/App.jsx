import "./App.css";
import { useState } from "react";

function App() {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        "https://YOUR-BACKEND-NAME.onrender.com/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ description }),
        }
      );

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Unable to connect to backend.");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h1>CrisisLink AI</h1>
      </nav>

      <section className="hero">
        <h2>Emergency Response System</h2>
        <p>AI-powered rapid detection and dispatch platform</p>
      </section>

      <section className="form-section">
        <div className="form-box">
          <textarea
            placeholder="Describe incident..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter location (e.g. MG Road Bangalore)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button className="submit-btn" onClick={handleSubmit}>
            {loading ? "Analyzing..." : "Analyze Emergency"}
          </button>

          {result && (
            <>
              <div className="result-box">
                <h3>AI Analysis Result</h3>
                <p>
                  <strong>Type:</strong> {result.type}
                </p>
                <p>
                  <strong>Severity:</strong> {result.severity}
                </p>
                <p>
                  <strong>Responders:</strong>{" "}
                  {result.responders.join(", ")}
                </p>
              </div>

              <div className="dashboard-box">
                <h3>🚨 Live Incident Dashboard</h3>
                <p>
                  <strong>Status:</strong> Responders Dispatched
                </p>
                <p>
                  <strong>ETA:</strong> 6 Minutes
                </p>
                <p>
                  <strong>Location:</strong> {location}
                </p>
              </div>

              <div className="map-box">
                <h3>📍 Incident Location</h3>

                <iframe
                  title="map"
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: "12px" }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://www.google.com/maps?q=${location}&output=embed`}
                ></iframe>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
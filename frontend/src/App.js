import React, { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState([]);
  const [loadingAdd, setLoadingAdd] = useState(false);
  const [loadingRetrieve, setLoadingRetrieve] = useState(false);
  const [loadingDeleteId, setLoadingDeleteId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // ===== TOAST HANDLER =====
  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // For EBS 
  const API_BASE = "http://flask-backend-env.eba-j9yt7vmy.ap-southeast-1.elasticbeanstalk.com";

  const handleAdd = async () => {
    if (!text.trim()) {
      showToast("Please enter some text first", "error");
      return;
    }

    setLoadingAdd(true);

    // Add Entry Api
    try {
    // const res = await axios.post(`http://127.0.0.1:5000/add`, { text });
      const res = await axios.post(`${API_BASE}/add`, { text });
      showToast(res.data.message || "Entry added!", "success");
      setText("");
    } catch (err) {
      console.error(err);
      showToast("Error adding entry", "error");
    } finally {
      setLoadingAdd(false);
    }
  };

  // Retrieve Entry Api
  const handleRetrieve = async () => {
    setLoadingRetrieve(true);
    try {
      // const res = await axios.get(`http://127.0.0.1:5000/list`);
      const res = await axios.get(`${API_BASE}/list`);
      setEntries(res.data);
      showToast("Entries retrieved successfully", "info");
    } catch (err) {
      console.error(err);
      showToast("Error retrieving entries", "error");
    } finally {
      setLoadingRetrieve(false);
    }
  };

  // Delete Entry Api
  const handleDelete = async (id) => {
    setLoadingDeleteId(id);
    try {
      // For locally 
      // await axios.delete(`http://127.0.0.1:5000/delete/${id}`);
      
      // For EBS 
      await axios.delete(`${API_BASE}/delete/${id}`);
      setEntries((prev) => prev.filter((e) => e.id !== id));
      showToast("Entry deleted", "error");
    } catch (err) {
      console.error(err);
      showToast("Error deleting entry", "error");
    } finally {
      setLoadingDeleteId(null);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.toastContainer}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              ...styles.toast,
              ...(toast.type === "success"
                ? styles.successToast
                : toast.type === "info"
                ? styles.infoToast
                : styles.errorToast),
            }}
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div style={styles.card}>
        <h1 style={styles.title}>React + Flask + PostgreSQL</h1>
        <p style={styles.subtitle}>Manage your entries efficiently</p>

        <div style={styles.inputGroup}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your text here..."
            style={styles.input}
            onKeyPress={(e) => e.key === "Enter" && handleAdd()}
          />
        </div>

        <div style={styles.buttonGroup}>
          <button
            onClick={handleAdd}
            style={{ ...styles.button, ...styles.primaryButton }}
            disabled={loadingAdd || !text.trim()}
          >
            {loadingAdd ? "Adding..." : "Add Entry"}
          </button>
          <button
            onClick={handleRetrieve}
            style={{ ...styles.button, ...styles.secondaryButton }}
            disabled={loadingRetrieve}
          >
            {loadingRetrieve ? "Loading..." : "Retrieve All"}
          </button>
        </div>

        {entries.length > 0 && (
          <div style={styles.entriesSection}>
            <h2 style={styles.entriesTitle}>
              Saved Entries ({entries.length})
            </h2>
            <ul style={styles.entriesList}>
              {entries.map((entry) => (
                <li key={entry.id} style={styles.entryItem}>
                  <span style={styles.entryText}>{entry.text}</span>
                  <button
                    onClick={() => handleDelete(entry.id)}
                    style={styles.deleteButton}
                    disabled={loadingDeleteId === entry.id}
                  >
                    {loadingDeleteId === entry.id ? "Deleting..." : "Delete"}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    padding: "20px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    position: "relative",
  },
  toastContainer: {
    position: "fixed",
    top: "20px",
    right: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    zIndex: 1000,
  },
  toast: {
    padding: "12px 20px",
    borderRadius: "8px",
    fontSize: "0.95rem",
    fontWeight: "500",
    color: "#2d3748",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    animation: "slideInRight 0.3s ease",
  },
  successToast: {
    backgroundColor: "#d4f5e0",
    color: "#065f46",
  },
  infoToast: {
    backgroundColor: "#d6ecff",
    color: "#032184ff",
  },
  errorToast: {
    backgroundColor: "#ffe0e0",
    color: "#991b1b",
  },
  card: {
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    border: "1px solid #e1e5e9",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 8px 0",
    textAlign: "center",
  },
  subtitle: {
    fontSize: "1rem",
    color: "#718096",
    textAlign: "center",
    margin: "0 0 32px 0",
  },
  inputGroup: { marginBottom: "24px" },
  input: {
    width: "100%",
    padding: "12px 16px",
    fontSize: "1rem",
    border: "2px solid #e2e8f0",
    borderRadius: "8px",
    outline: "none",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  },
  buttonGroup: {
    display: "flex",
    gap: "12px",
    marginBottom: "32px",
  },
  button: {
    flex: 1,
    padding: "12px 24px",
    fontSize: "1rem",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    outline: "none",
  },
  primaryButton: { backgroundColor: "#0e66aeff", color: "white" },
  secondaryButton: { backgroundColor: "#e2e8f0", color: "#4a5568" },
  entriesSection: {
    borderTop: "1px solid #e2e8f0",
    paddingTop: "24px",
  },
  entriesTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#2d3748",
    margin: "0 0 16px 0",
  },
  entriesList: { listStyle: "none", padding: 0, margin: 0 },
  entryItem: {
    padding: "12px 16px",
    backgroundColor: "#f7fafc",
    border: "1px solid #edf2f7",
    borderRadius: "6px",
    marginBottom: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  entryText: { color: "#4a5568", fontSize: "1rem" },
  deleteButton: {
    backgroundColor: "#da003eff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    cursor: "pointer",
    fontWeight: "600",
  },
};

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(120%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}

export default App;

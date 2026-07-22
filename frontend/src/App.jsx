import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000";

function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  if (isToday) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/tasks`);
      setTasks(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Can't reach the server. Is the backend running on port 5000?");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    try {
      setSubmitting(true);
      const res = await axios.post(`${API_URL}/add`, { text: trimmed });
      setTasks([res.data, ...tasks]);
      setText("");
      setError("");
    } catch (err) {
      console.error(err);
      setError("That task didn't save. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="sheet">
      <div className="punch-holes" aria-hidden="true" />

      <header className="sheet-header">
        <h1>To&#8209;Do</h1>
        <span className="tally">
          {tasks.length === 0
            ? "empty page"
            : `${tasks.length} ${tasks.length === 1 ? "item" : "items"}`}
        </span>
      </header>

      <div className="entry-row">
        <span className="line-no">{tasks.length + 1}.</span>
        <input
          type="text"
          placeholder="Write a task, press Enter…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="New task"
          disabled={submitting}
        />
        <button onClick={addTask} disabled={submitting}>
          {submitting ? "Adding…" : "Add"}
        </button>
      </div>

      {error && <p className="note error">{error}</p>}

      {loading ? (
        <p className="note">reading page…</p>
      ) : tasks.length === 0 ? (
        <p className="note empty">Nothing jotted down yet. Start above.</p>
      ) : (
        <ul className="lines">
          {tasks.map((task, i) => (
            <li className="line" key={task._id} style={{ animationDelay: `${i * 35}ms` }}>
              <span className="line-no">{tasks.length - i}.</span>
              <span className="line-text">{task.text}</span>
              <span className="line-date">{formatDate(task.createdAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
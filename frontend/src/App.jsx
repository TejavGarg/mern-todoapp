import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskItem from "./TaskItem.jsx";
import "./App.css";

const API_URL = "http://localhost:5000";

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

  const updateTask = async (id, changes) => {
    try {
      const res = await axios.put(`${API_URL}/update/${id}`, changes);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      setError("");
    } catch (err) {
      console.error(err);
      setError("That change didn't save. Try again.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/delete/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      setError("");
    } catch (err) {
      console.error(err);
      setError("Couldn't delete that task. Try again.");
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
            : `${tasks.filter((t) => t.completed).length}/${tasks.length} done`}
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
            <TaskItem
              key={task._id}
              task={task}
              lineNo={tasks.length - i}
              onUpdate={updateTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
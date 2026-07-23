import React, { useState } from "react";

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

function TaskItem({ task, lineNo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setBusy(true);
    await onUpdate(task._id, { text: trimmed });
    setBusy(false);
    setIsEditing(false);
  };

  const cancel = () => {
    setDraft(task.text);
    setIsEditing(false);
  };

  const toggleCompleted = async () => {
    setBusy(true);
    await onUpdate(task._id, { completed: !task.completed });
    setBusy(false);
  };

  const remove = async () => {
    setBusy(true);
    await onDelete(task._id);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") cancel();
  };

  return (
    <li className={`line ${task.completed ? "line-done" : ""}`}>
      <span className="line-no">{lineNo}.</span>

      <input
        type="checkbox"
        className="checkbox"
        checked={task.completed || false}
        onChange={toggleCompleted}
        disabled={busy || isEditing}
        aria-label={task.completed ? "Mark as not done" : "Mark as done"}
      />

      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          disabled={busy}
        />
      ) : (
        <span className="line-text">{task.text}</span>
      )}

      <span className="line-date">{formatDate(task.createdAt)}</span>

      <span className="line-actions">
        {isEditing ? (
          <>
            <button className="icon-btn" onClick={save} disabled={busy} title="Save">
              Save
            </button>
            <button className="icon-btn" onClick={cancel} disabled={busy} title="Cancel">
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="icon-btn"
              onClick={() => setIsEditing(true)}
              disabled={busy}
              title="Edit task"
            >
              Edit
            </button>
            <button
              className="icon-btn icon-btn-danger"
              onClick={remove}
              disabled={busy}
              title="Delete task"
            >
              Delete
            </button>
          </>
        )}
      </span>
    </li>
  );
}

export default TaskItem;
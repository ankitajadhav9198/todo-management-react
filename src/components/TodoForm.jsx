
import { useEffect, useState } from "react";

function TodoForm({ onSubmit, editingTodo, onCancel }) {
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setCompleted(editingTodo.completed);
    } else {
      setTitle("");
      setCompleted(false);
    }

    setError("");
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    onSubmit({
      title: title.trim(),
      completed,
    });

    if (!editingTodo) {
      setTitle("");
      setCompleted(false);
    }

    setError("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Todo Title</label>
        <input
          type="text"
          placeholder="Enter todo title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
        />
        {error && <span className="error">{error}</span>}
      </div>

      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
        />
        Completed
      </label>

      <div className="form-actions">
        <button type="submit" className="primary-btn">
          {editingTodo ? "Update Todo" : "Add Todo"}
        </button>

        {editingTodo && (
          <button
            type="button"
            className="secondary-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TodoForm;

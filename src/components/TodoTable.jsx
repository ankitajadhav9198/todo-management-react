
function TodoTable({ todos, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table className="todo-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Completed Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {todos.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-message">
                No todos found
              </td>
            </tr>
          ) : (
            todos.map((todo) => (
              <tr key={todo.id}>
                <td>{todo.id}</td>

                <td>{todo.title}</td>

                <td>
                  <span
                    className={
                      todo.completed
                        ? "status completed"
                        : "status pending"
                    }
                  >
                    {todo.completed ? "Completed" : "Pending"}
                  </span>
                </td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => onEdit(todo)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => onDelete(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TodoTable;

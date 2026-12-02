
import { useState, useEffect, useCallback } from "react";

import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoService";

import TodoForm from "./components/TodoForm";
import TodoTable from "./components/TodoTable";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";

import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingTodo, setEditingTodo] = useState(null);

  const todosPerPage = 10;

  // Fetch todos when application loads
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);
        const data = await getTodos();
        setTodos(data);
        setError("");
      } catch (err) {
        setError("Unable to load todos. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  // Handle search
  const handleSearch = useCallback((value) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  }, []);

  // Filter todos by title
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm)
  );

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredTodos.length / todosPerPage
  );

  const startIndex = (currentPage - 1) * todosPerPage;

  const currentTodos = filteredTodos.slice(
    startIndex,
    startIndex + todosPerPage
  );

  // Create or update todo
  
const handleSubmit = async (todoData) => {
  try {
    setError("");

    if (editingTodo) {
      // Newly created todos are updated locally
      if (editingTodo.isLocal) {
        setTodos((prevTodos) =>
          prevTodos.map((todo) =>
            todo.id === editingTodo.id
              ? { ...todo, ...todoData }
              : todo
          )
        );
      } else {
        // Existing API todos are updated using PUT
        const updatedTodo = await updateTodo(
          editingTodo.id,
          {
            ...editingTodo,
            ...todoData,
          }
        );

        setTodos((prevTodos) =>
          prevTodos.map((todo) =>
            todo.id === editingTodo.id
              ? { ...todo, ...updatedTodo, ...todoData }
              : todo
          )
        );
      }

      setEditingTodo(null);

    } else {
      // Create todo using POST
      const newTodo = await createTodo({
        ...todoData,
        userId: 1,
      });

        const newTodoWithId = {
          ...newTodo,
          ...todoData,
          id: Math.max(...todos.map((todo) => todo.id)) + 1,
          userId: 1,
          isLocal: true,
        };

        // Add new todo at the end of the list
        setTodos((prevTodos) => [
          ...prevTodos,
          newTodoWithId,
        ]);

        // Navigate to the last page
        const newTotalRecords = todos.length + 1;

        setCurrentPage(
          Math.ceil(newTotalRecords / todosPerPage)
        );

    }

  } catch (err) {
    console.error("Save Todo Error:", err);
    setError("Unable to save todo. Please try again.");
  }
};


  // Edit todo
  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };

  // Cancel edit
  const handleCancel = () => {
    setEditingTodo(null);
  };

  // Delete todo
 
const handleDelete = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this todo?"
  );

  if (!confirmed) return;

  try {
    setError("");

    const selectedTodo = todos.find(
      (todo) => todo.id === id
    );

    // Call DELETE API only for existing server records
    if (!selectedTodo.isLocal) {
      await deleteTodo(id);
    }

    const updatedTodos = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(updatedTodos);

    const remainingFilteredCount = updatedTodos.filter(
      (todo) =>
        todo.title.toLowerCase().includes(searchTerm)
    ).length;

    const updatedTotalPages = Math.ceil(
      remainingFilteredCount / todosPerPage
    );

    if (currentPage > Math.max(1, updatedTotalPages)) {
      setCurrentPage(Math.max(1, updatedTotalPages));
    }

    if (editingTodo?.id === id) {
      setEditingTodo(null);
    }

  } catch (err) {
    console.error("Delete Todo Error:", err);
    setError("Unable to delete todo. Please try again.");
  }
};


  return (
    <div className="app-container">

      <header className="app-header">
        <div>
          <h1>Todo Management</h1>
          <p>Manage your daily tasks efficiently</p>
        </div>

        <div className="total-count">
          Total Todos: {todos.length}
        </div>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <section className="form-section">
        <h2>
          {editingTodo ? "Edit Todo" : "Add New Todo"}
        </h2>

        <TodoForm
          onSubmit={handleSubmit}
          editingTodo={editingTodo}
          onCancel={handleCancel}
        />
      </section>

      <section className="list-section">
        <div className="list-header">
          <h2>Todo List</h2>

          <SearchBar onSearch={handleSearch} />
        </div>

        {loading ? (
          <div className="loading">
            Loading todos...
          </div>
        ) : (
          <>
            <TodoTable
              todos={currentTodos}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

            {totalPages > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}

            <p className="record-info">
              Showing {filteredTodos.length === 0 ? 0 : startIndex + 1}
              {" - "}
              {Math.min(startIndex + todosPerPage, filteredTodos.length)}
              {" of "}
              {filteredTodos.length} records
            </p>
          </>
        )}
      </section>

    </div>
  );
}

export default App;

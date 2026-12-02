
const API_URL = "https://jsonplaceholder.typicode.com/todos";

// Fetch all todos
export const getTodos = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  return await response.json();
};

// Create todo
export const createTodo = async (todo) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });

  if (!response.ok) {
    throw new Error("Failed to create todo");
  }

  return await response.json();
};

// Update todo

export const updateTodo = async (id, todo) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });

    if (!response.ok) {
      throw new Error(`Update failed: ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Update API Error:", error);
    throw error;
  }
};


// Delete todo
export const deleteTodo = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete todo");
  }

  return true;
};

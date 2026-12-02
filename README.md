# Todo Management Application

A responsive Todo Management application developed using React and Vite as part of a technical assessment.

## Features

- Fetch 200 todos using REST API.
- Display todos in a table.
- Client-side pagination with 10 records per page.
- Case-insensitive search by todo title.
- Debounced search with 500ms delay.
- Create new todos.
- Edit existing todos.
- Delete todos with confirmation.
- Form validation for required title.
- Loading indicator and error handling.
- Responsive user interface.

## Technologies Used

- React
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3
- Fetch API
- React Hooks

## API Integration

API Base URL: https://jsonplaceholder.typicode.com/todos

| Operation | Method | Endpoint |
|---|---|---|
| Fetch Todos | GET | /todos |
| Create Todo | POST | /todos |
| Update Todo | PUT | /todos/{id} |
| Delete Todo | DELETE | /todos/{id} |

## Project Structure

```text
src/
├── components/
│   ├── TodoForm.jsx
│   ├── TodoTable.jsx
│   ├── Pagination.jsx
│   └── SearchBar.jsx
├── services/
│   └── todoService.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Installation

Clone the repository:

```bash
git clone https://github.com/ankitajadhav9198/todo-management-react.git
```

Navigate to the project:

```bash
cd todo-management-react
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Important Note

JSONPlaceholder is a mock REST API. POST, PUT and DELETE operations do not permanently modify server data.

Newly created todos are maintained in React state and updated locally. Existing API records use the respective API operations.

## Author

Ankita Shinde
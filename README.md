# FE12 - React API Integration Using Fetch and Axios

## Task

Build an employee management application that communicates with a REST API. The application allows users to list, view, create, edit, and delete employees. It covers API integration concepts including Axios instances, interceptors, request cancellation, loading states, error handling, search, filtering, and pagination.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| Vite | Development server and build tool |
| Axios | HTTP client for API requests |
| React Router DOM | Client-side routing |
| JSON Server | Local REST API for persistent data |

---

## Concepts Implemented

- Axios instance with base URL and timeout from environment variables
- Request interceptor for attaching Bearer token authorization header
- Response interceptor for normalizing server and network errors
- GET, POST, PUT, PATCH, and DELETE requests
- Async/await for all API calls
- AbortController for request cancellation on component unmount
- Loading indicators using a Spinner component
- Error display using an ErrorMessage component
- Search and filtering on the employee list
- Pagination
- Empty state handling
- Network failure handling
- Environment variables for API configuration
- Separated API service module from UI components

---

## File Structure

```
assessment-fe12/
├── db.json                      # Local JSON Server database
├── .env                         # Environment variables (gitignored)
├── .env.example                 # Environment variable template
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                 # React entry point
    ├── App.jsx                  # Route definitions
    ├── index.css                # Global styles
    ├── api/
    │   ├── axiosInstance.js     # Axios instance, interceptors, auth header
    │   └── employeeService.js   # All API functions (GET, POST, PUT, PATCH, DELETE)
    ├── components/
    │   ├── Spinner.jsx          # Loading indicator
    │   ├── ErrorMessage.jsx     # Error display
    │   └── Pagination.jsx       # Page navigation
    └── pages/
        ├── EmployeeList.jsx     # List all employees, search, filter, paginate, delete
        ├── EmployeeForm.jsx     # Create and edit employee form
        └── EmployeeDetail.jsx   # View single employee details
```

---

## How to Run

You need two terminals running at the same time.

### Terminal 1 — Start the API server

```bash
json-server --watch db.json --port 3001
```

This starts the local REST API at `http://localhost:3001/employees`.

### Terminal 2 — Start the React app

```bash
npm run dev
```

This starts the Vite development server at `http://localhost:5173`.

Open `http://localhost:5173` in your browser.

---

## Environment Variables

Create a `.env` file in the project root with the following:

```
VITE_API_BASE_URL=http://localhost:3001
VITE_API_TIMEOUT=10000
```

---

## Available Routes

| Route | Description |
|---|---|
| `/` | Employee list with search, filter, and pagination |
| `/employees/new` | Add a new employee |
| `/employees/:id` | View employee details |
| `/employees/:id/edit` | Edit an employee |

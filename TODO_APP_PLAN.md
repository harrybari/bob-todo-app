# Todo Application - Technical Plan

## Overview
A simple todo application with Python Flask backend, SQLite database, and vanilla JavaScript frontend supporting basic CRUD operations.

---

## 1. Project Directory Structure

```
todo-app/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── database.py            # Database initialization and operations
│   ├── models.py              # Data models
│   ├── requirements.txt       # Python dependencies
│   └── todos.db              # SQLite database (auto-generated)
├── frontend/
│   ├── index.html            # Main HTML page
│   ├── styles.css            # CSS styling
│   └── app.js                # JavaScript logic
├── .gitignore                # Git ignore file
└── README.md                 # Setup and usage instructions
```

---

## 2. API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/todos` | Get all todos | None | `[{id, title, description, completed, created_at}]` |
| GET | `/todos/<id>` | Get single todo | None | `{id, title, description, completed, created_at}` |
| POST | `/todos` | Create new todo | `{title, description?}` | `{id, title, description, completed, created_at}` |
| PUT | `/todos/<id>` | Update todo | `{title?, description?, completed?}` | `{id, title, description, completed, created_at}` |
| DELETE | `/todos/<id>` | Delete todo | None | `{message: "Todo deleted"}` |

### Response Codes
- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Invalid input
- `404 Not Found` - Todo not found
- `500 Internal Server Error` - Server error

---

## 3. Database Schema

### Table: `todos`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique identifier |
| title | TEXT | NOT NULL | Todo title (required) |
| description | TEXT | NULL | Optional description |
| completed | BOOLEAN | NOT NULL, DEFAULT 0 | Completion status |
| created_at | TIMESTAMP | NOT NULL, DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

### SQL Schema
```sql
CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

## 4. Technology Stack

### Backend
- **Framework**: Flask 3.0+
- **Database**: SQLite 3
- **CORS**: Flask-CORS (for cross-origin requests)
- **Python Version**: 3.8+

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox/Grid
- **JavaScript**: ES6+ vanilla JavaScript
- **HTTP Client**: Fetch API

### Development Tools
- **Virtual Environment**: venv
- **Package Manager**: pip
- **Version Control**: Git

---

## 5. Key Features

### Backend Features
- RESTful API design
- SQLite database with proper schema
- CORS enabled for frontend communication
- Input validation and error handling
- JSON response format

### Frontend Features
- Single-page application (SPA)
- Real-time UI updates
- Add new todos
- Mark todos as complete/incomplete
- Edit existing todos
- Delete todos
- Responsive design
- Clean, intuitive interface

---

## 6. Implementation Flow

```mermaid
graph TD
    A[User Opens Browser] --> B[Load index.html]
    B --> C[Load CSS & JS]
    C --> D[Fetch All Todos from API]
    D --> E[Render Todos in UI]
    E --> F{User Action}
    F -->|Add Todo| G[POST /api/todos]
    F -->|Toggle Complete| H[PUT /api/todos/id]
    F -->|Edit Todo| I[PUT /api/todos/id]
    F -->|Delete Todo| J[DELETE /api/todos/id]
    G --> K[Update Database]
    H --> K
    I --> K
    J --> K
    K --> L[Return JSON Response]
    L --> M[Update UI]
    M --> E
```

---

## 7. API Request/Response Examples

### Create Todo
**Request:**
```http
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-04-17T00:42:00Z"
}
```

### Get All Todos
**Request:**
```http
GET /api/todos
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-04-17T00:42:00Z"
  },
  {
    "id": 2,
    "title": "Finish project",
    "description": null,
    "completed": true,
    "created_at": "2026-04-17T00:43:00Z"
  }
]
```

### Update Todo
**Request:**
```http
PUT /api/todos/1
Content-Type: application/json

{
  "completed": true
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": true,
  "created_at": "2026-04-17T00:42:00Z"
}
```

### Delete Todo
**Request:**
```http
DELETE /api/todos/1
```

**Response:**
```json
{
  "message": "Todo deleted successfully"
}
```

---

## 8. Setup Instructions

### Backend Setup
1. Create virtual environment: `python -m venv venv`
2. Activate virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
3. Install dependencies: `pip install -r requirements.txt`
4. Run Flask app: `python backend/app.py`
5. Server runs on `http://localhost:5000`

### Frontend Setup
1. Open `frontend/index.html` in a web browser
2. Or use a simple HTTP server:
   - Python: `python -m http.server 8000`
   - Node.js: `npx http-server frontend`

---

## 9. Dependencies

### requirements.txt
```
Flask==3.0.0
Flask-CORS==4.0.0
```

---

## 10. Security Considerations

For this simple application:
- Input validation on both frontend and backend
- SQL injection prevention (using parameterized queries)
- CORS configured for development (restrict in production)
- No authentication required (single user)

---

## 11. Future Enhancements (Optional)

- Add due dates for todos
- Implement categories/tags
- Add search and filter functionality
- Implement data persistence with local storage backup
- Add user authentication for multi-user support
- Deploy to cloud platform (Heroku, AWS, etc.)

---

## 12. Testing Strategy

### Manual Testing Checklist
- [ ] Create a new todo
- [ ] View all todos
- [ ] Mark todo as complete
- [ ] Mark todo as incomplete
- [ ] Edit todo title and description
- [ ] Delete a todo
- [ ] Test with empty title (should fail)
- [ ] Test API endpoints with Postman/curl
- [ ] Test responsive design on mobile

---

## Next Steps

1. Review this plan and confirm it meets your requirements
2. Switch to Code mode to implement the application
3. Follow the todo list to build each component systematically
4. Test the application thoroughly
5. Document any additional features or changes needed
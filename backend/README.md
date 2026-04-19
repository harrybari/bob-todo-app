# Todo App Backend

Flask REST API backend for the Todo application with SQLAlchemy and SQLite.

## Features

- RESTful API with full CRUD operations
- SQLAlchemy ORM for database operations
- SQLite database (no setup required)
- CORS enabled for frontend communication
- Input validation and error handling

## Setup Instructions

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv
```

### 2. Activate Virtual Environment

**macOS/Linux:**
```bash
source venv/bin/activate
```

**Windows:**
```bash
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Get All Todos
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
    "created_at": "2026-04-17T00:42:00.000000"
  }
]
```

### Get Single Todo
```http
GET /api/todos/<id>
```

### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

### Update Todo
```http
PUT /api/todos/<id>
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

### Delete Todo
```http
DELETE /api/todos/<id>
```

### Health Check
```http
GET /api/health
```

## Testing with curl

### Create a todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"Test description"}'
```

### Get all todos
```bash
curl http://localhost:5000/api/todos
```

### Update a todo
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

### Delete a todo
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # SQLAlchemy Todo model
├── database.py         # Database initialization
├── requirements.txt    # Python dependencies
├── .gitignore         # Git ignore file
└── todos.db           # SQLite database (auto-generated)
```

## Database Schema

**Table: todos**

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY |
| title | VARCHAR(200) | NOT NULL |
| description | TEXT | NULL |
| completed | BOOLEAN | NOT NULL, DEFAULT FALSE |
| created_at | DATETIME | NOT NULL, DEFAULT CURRENT_TIMESTAMP |

## Error Handling

The API returns appropriate HTTP status codes:

- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Invalid input
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Development Notes

- The database is automatically created when you first run the app
- Debug mode is enabled by default (disable in production)
- CORS is enabled for all origins (restrict in production)
- The database file (`todos.db`) is created in the backend directory
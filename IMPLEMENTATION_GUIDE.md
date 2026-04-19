# Todo Application - Implementation Guide

## Quick Start Checklist

### Phase 1: Project Setup
- [ ] Create `backend/` and `frontend/` directories
- [ ] Create Python virtual environment
- [ ] Create `requirements.txt` with Flask and Flask-CORS
- [ ] Install dependencies

### Phase 2: Backend Implementation
- [ ] Create [`database.py`](backend/database.py) - Database initialization and CRUD operations
- [ ] Create [`models.py`](backend/models.py) - Todo data model
- [ ] Create [`app.py`](backend/app.py) - Flask API with all endpoints
- [ ] Test API endpoints with curl or Postman

### Phase 3: Frontend Implementation
- [ ] Create [`index.html`](frontend/index.html) - UI structure
- [ ] Create [`styles.css`](frontend/styles.css) - Styling
- [ ] Create [`app.js`](frontend/app.js) - JavaScript logic
- [ ] Test frontend-backend integration

### Phase 4: Documentation & Testing
- [ ] Create `README.md` with setup instructions
- [ ] Create `.gitignore` file
- [ ] Test all CRUD operations
- [ ] Verify error handling

---

## File Implementation Order

### 1. Backend Files (Implement First)

#### [`backend/requirements.txt`](backend/requirements.txt)
```txt
Flask==3.0.0
Flask-CORS==4.0.0
```

#### [`backend/models.py`](backend/models.py)
**Purpose**: Define Todo data structure
**Key Functions**:
- `Todo` class with attributes: id, title, description, completed, created_at
- `to_dict()` method for JSON serialization
- `from_dict()` method for deserialization

#### [`backend/database.py`](backend/database.py)
**Purpose**: Database operations
**Key Functions**:
- `init_db()` - Create todos table
- `get_all_todos()` - Fetch all todos
- `get_todo_by_id(id)` - Fetch single todo
- `create_todo(title, description)` - Insert new todo
- `update_todo(id, data)` - Update existing todo
- `delete_todo(id)` - Delete todo

#### [`backend/app.py`](backend/app.py)
**Purpose**: Flask API server
**Key Components**:
- Flask app initialization
- CORS configuration
- Route handlers for all endpoints
- Error handling
- Server startup code

**Routes to Implement**:
```python
@app.route('/api/todos', methods=['GET'])
@app.route('/api/todos/<int:id>', methods=['GET'])
@app.route('/api/todos', methods=['POST'])
@app.route('/api/todos/<int:id>', methods=['PUT'])
@app.route('/api/todos/<int:id>', methods=['DELETE'])
```

### 2. Frontend Files (Implement Second)

#### [`frontend/index.html`](frontend/index.html)
**Key Elements**:
- Document structure with semantic HTML
- Form for adding new todos (input for title, textarea for description)
- Container for displaying todo list
- Link to CSS and JavaScript files

**Required Elements**:
```html
- <form id="todo-form">
- <input id="todo-title">
- <textarea id="todo-description">
- <button type="submit">
- <div id="todo-list">
```

#### [`frontend/styles.css`](frontend/styles.css)
**Styling Requirements**:
- Clean, modern design
- Responsive layout (mobile-friendly)
- Todo item styling (card-based layout)
- Completed todo visual state (strikethrough, different color)
- Button hover effects
- Form styling

**Key Selectors**:
```css
- body, container
- #todo-form
- .todo-item
- .todo-item.completed
- .btn (for buttons)
```

#### [`frontend/app.js`](frontend/app.js)
**Key Functions**:
- `fetchTodos()` - GET all todos from API
- `renderTodos(todos)` - Display todos in DOM
- `addTodo(title, description)` - POST new todo
- `toggleComplete(id, completed)` - PUT update completion status
- `updateTodo(id, data)` - PUT update todo details
- `deleteTodo(id)` - DELETE todo
- Event listeners for form submission and todo actions

**API Base URL**: `http://localhost:5000/api`

---

## Code Snippets

### Database Connection (SQLite)
```python
import sqlite3

def get_db_connection():
    conn = sqlite3.connect('todos.db')
    conn.row_factory = sqlite3.Row
    return conn
```

### Flask CORS Setup
```python
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
```

### Fetch API Example (JavaScript)
```javascript
async function fetchTodos() {
    const response = await fetch('http://localhost:5000/api/todos');
    const todos = await response.json();
    return todos;
}
```

### Create Todo Example
```javascript
async function addTodo(title, description) {
    const response = await fetch('http://localhost:5000/api/todos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, description })
    });
    return await response.json();
}
```

---

## Testing Commands

### Test Backend API

```bash
# Get all todos
curl http://localhost:5000/api/todos

# Create a todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"Test description"}'

# Update a todo
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a todo
curl -X DELETE http://localhost:5000/api/todos/1
```

### Run Backend Server
```bash
cd backend
python app.py
# Server runs on http://localhost:5000
```

### Run Frontend
```bash
# Option 1: Open index.html directly in browser
open frontend/index.html

# Option 2: Use Python HTTP server
cd frontend
python -m http.server 8000
# Open http://localhost:8000
```

---

## Common Issues & Solutions

### Issue: CORS Error
**Solution**: Ensure Flask-CORS is installed and configured in [`app.py`](backend/app.py)

### Issue: Database Not Found
**Solution**: Run `init_db()` function to create the database and table

### Issue: Port Already in Use
**Solution**: Change Flask port in [`app.py`](backend/app.py): `app.run(port=5001)`

### Issue: Frontend Can't Connect to Backend
**Solution**: Verify backend is running and API URL in [`app.js`](frontend/app.js) is correct

---

## Best Practices

### Backend
- Use parameterized queries to prevent SQL injection
- Validate input data before database operations
- Return appropriate HTTP status codes
- Handle exceptions with try-except blocks
- Close database connections properly

### Frontend
- Use async/await for API calls
- Handle errors gracefully with try-catch
- Provide user feedback for actions (loading states, success/error messages)
- Validate form input before submission
- Keep UI in sync with backend state

### General
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused
- Test each feature as you build it
- Commit code regularly with clear messages

---

## File Size Estimates

| File | Estimated Lines | Complexity |
|------|----------------|------------|
| [`backend/app.py`](backend/app.py) | ~100-150 | Medium |
| [`backend/database.py`](backend/database.py) | ~80-120 | Medium |
| [`backend/models.py`](backend/models.py) | ~30-50 | Low |
| [`frontend/index.html`](frontend/index.html) | ~60-80 | Low |
| [`frontend/styles.css`](frontend/styles.css) | ~100-150 | Low |
| [`frontend/app.js`](frontend/app.js) | ~150-200 | Medium |

---

## Next Steps

1. **Review the plan** - Ensure all requirements are covered
2. **Ask questions** - Clarify any uncertainties
3. **Switch to Code mode** - Begin implementation
4. **Follow the todo list** - Work through each task systematically
5. **Test frequently** - Verify each component works before moving on

Ready to start building? Switch to Code mode to begin implementation!
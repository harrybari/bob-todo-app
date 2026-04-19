# 📝 Full-Stack Todo Application

A modern, full-stack todo application with a Flask REST API backend and a responsive vanilla JavaScript frontend.

## 🌟 Features

### Backend (Flask)
- ✅ RESTful API with proper HTTP methods
- ✅ SQLite database with SQLAlchemy ORM
- ✅ CORS enabled for frontend integration
- ✅ Comprehensive error handling
- ✅ 96% test coverage with pytest
- ✅ Input validation and sanitization

### Frontend (Vanilla JS)
- ✨ Modern, clean UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎯 Filter todos (All, Active, Completed)
- 📊 Real-time statistics
- 🎨 Smooth animations and transitions
- ⚡ Fast and lightweight (no frameworks)

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd bob-intro-labs-scratch
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

### Running the Application

#### Option 1: Run Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
python app.py
```
Backend will run on `http://localhost:5001`

**Terminal 2 - Frontend:**
```bash
cd frontend
python -m http.server 8000
```
Frontend will run on `http://localhost:8000`

#### Option 2: Quick Start Script

```bash
# Start backend
cd backend && python app.py &

# Start frontend
cd frontend && python -m http.server 8000 &

# Open in browser
open http://localhost:8000
```

## 📁 Project Structure

```
.
├── backend/
│   ├── app.py              # Flask application and API routes
│   ├── models.py           # SQLAlchemy database models
│   ├── database.py         # Database initialization
│   ├── test_app.py         # Comprehensive test suite (31 tests)
│   ├── requirements.txt    # Python dependencies
│   └── README.md          # Backend documentation
├── frontend/
│   ├── index.html         # Main HTML structure
│   ├── styles.css         # Responsive CSS styling
│   ├── app.js            # JavaScript for API interactions
│   └── README.md         # Frontend documentation
├── ARCHITECTURE.md        # System architecture documentation
├── IMPLEMENTATION_GUIDE.md # Implementation details
├── PROJECT_SUMMARY.md     # Project overview
└── README.md             # This file
```

## 🔌 API Endpoints

### Base URL: `http://localhost:5001/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/todos` | Get all todos |
| GET | `/todos/<id>` | Get a single todo |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/<id>` | Update a todo |
| DELETE | `/todos/<id>` | Delete a todo |

### Example Requests

**Create a todo:**
```bash
curl -X POST http://localhost:5001/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Get all todos:**
```bash
curl http://localhost:5001/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5001/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5001/api/todos/1
```

## 🧪 Testing

### Run Backend Tests

```bash
cd backend
python -m pytest test_app.py -v --cov=app --cov-report=term-missing
```

**Test Results:**
- ✅ 31 tests passing
- ✅ 96% code coverage
- ✅ All CRUD operations tested
- ✅ Error handling verified
- ✅ Edge cases covered

### Test Coverage Report

```
Name     Stmts   Miss  Cover   Missing
--------------------------------------
app.py      75      3    96%   35-36, 115
--------------------------------------
TOTAL       75      3    96%
```

## 🎨 Frontend Features

### User Interface
- Clean, modern design with gradient background
- Card-based layout for todos
- Smooth animations and transitions
- Loading and error states
- Empty state with helpful message

### Functionality
- Add todos with title and optional description
- Mark todos as complete/incomplete
- Delete todos with confirmation
- Filter by All/Active/Completed
- Real-time statistics (Total, Active, Completed)
- Responsive design for all screen sizes

### Responsive Breakpoints
- **Desktop:** > 768px
- **Tablet:** 481px - 768px
- **Mobile:** ≤ 480px

## 🛠️ Technology Stack

### Backend
- **Framework:** Flask 3.0.0
- **Database:** SQLite with SQLAlchemy 3.1.1
- **CORS:** Flask-CORS 4.0.0
- **Testing:** pytest 7.4.3, pytest-cov 4.1.0

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Fetch API** - For HTTP requests

## 📊 Database Schema

### Todo Model
```python
{
    "id": Integer (Primary Key),
    "title": String(200) (Required),
    "description": Text (Optional),
    "completed": Boolean (Default: False),
    "created_at": DateTime (Auto-generated)
}
```

## 🔒 Security Features

- Input validation and sanitization
- XSS prevention with HTML escaping
- CORS configuration for API security
- SQL injection prevention via SQLAlchemy ORM
- Error messages don't expose sensitive information

## 🐛 Troubleshooting

### Port Already in Use
If port 5001 or 8000 is already in use:

**Backend:**
```python
# In app.py, change the port:
app.run(debug=True, host='0.0.0.0', port=5002)
```

**Frontend:**
```bash
python -m http.server 8001
# Update API_BASE_URL in app.js accordingly
```

### CORS Issues
Ensure Flask-CORS is installed and the backend is running before accessing the frontend.

### Database Issues
Delete `todos.db` and restart the backend to reset the database:
```bash
cd backend
rm todos.db
python app.py
```

## 📝 Development

### Adding New Features

1. **Backend:** Add routes in `app.py`, update models in `models.py`
2. **Frontend:** Update `app.js` for API calls, `styles.css` for styling
3. **Tests:** Add tests in `test_app.py` for new endpoints

### Code Style
- Backend: Follow PEP 8 guidelines
- Frontend: Use consistent indentation and naming conventions
- Comments: Document complex logic

## 🚦 Stopping the Servers

```bash
# Find and kill backend process
lsof -ti:5001 | xargs kill -9

# Find and kill frontend process
lsof -ti:8000 | xargs kill -9
```

Or use Ctrl+C in the terminal where servers are running.

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Made with ❤️ by Bob

## 🙏 Acknowledgments

- Flask documentation
- MDN Web Docs
- Modern CSS techniques and best practices

---

**Happy Coding! 🎉**
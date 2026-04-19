# Todo Application - Architecture Overview

## System Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend (Browser)"]
        HTML[index.html<br/>UI Structure]
        CSS[styles.css<br/>Styling]
        JS[app.js<br/>Business Logic]
    end
    
    subgraph Backend["Backend (Flask Server)"]
        API[app.py<br/>REST API Endpoints]
        DB_OPS[database.py<br/>DB Operations]
        MODELS[models.py<br/>Data Models]
    end
    
    subgraph Database["Database (SQLite)"]
        TODOS_TABLE[(todos table)]
    end
    
    HTML --> JS
    CSS --> HTML
    JS -->|HTTP Requests| API
    API -->|JSON Responses| JS
    API --> DB_OPS
    DB_OPS --> MODELS
    MODELS --> TODOS_TABLE
    
    style Frontend fill:#e1f5ff
    style Backend fill:#fff4e1
    style Database fill:#f0f0f0
```

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Flask API
    participant SQLite DB
    
    User->>Browser: Open Application
    Browser->>Flask API: GET /api/todos
    Flask API->>SQLite DB: SELECT * FROM todos
    SQLite DB-->>Flask API: Return todos
    Flask API-->>Browser: JSON Response
    Browser-->>User: Display Todos
    
    User->>Browser: Add New Todo
    Browser->>Flask API: POST /api/todos
    Flask API->>SQLite DB: INSERT INTO todos
    SQLite DB-->>Flask API: Return new todo
    Flask API-->>Browser: JSON Response
    Browser-->>User: Update UI
    
    User->>Browser: Toggle Complete
    Browser->>Flask API: PUT /api/todos/:id
    Flask API->>SQLite DB: UPDATE todos
    SQLite DB-->>Flask API: Return updated todo
    Flask API-->>Browser: JSON Response
    Browser-->>User: Update UI
    
    User->>Browser: Delete Todo
    Browser->>Flask API: DELETE /api/todos/:id
    Flask API->>SQLite DB: DELETE FROM todos
    SQLite DB-->>Flask API: Confirm deletion
    Flask API-->>Browser: Success message
    Browser-->>User: Update UI
```

## Component Responsibilities

### Frontend Components

**index.html**
- Page structure and layout
- Todo list container
- Input form for new todos
- Action buttons

**styles.css**
- Visual styling
- Responsive layout
- Interactive states
- Color scheme and typography

**app.js**
- API communication via Fetch
- DOM manipulation
- Event handling
- State management
- UI updates

### Backend Components

**app.py**
- Flask application setup
- Route definitions
- Request handling
- Response formatting
- CORS configuration

**database.py**
- Database connection
- Table initialization
- CRUD operations
- Query execution

**models.py**
- Todo data structure
- Data validation
- Serialization/deserialization

## Technology Stack Details

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | HTML5 | Structure |
| Frontend | CSS3 | Styling |
| Frontend | JavaScript ES6+ | Logic |
| Backend | Python 3.8+ | Server language |
| Backend | Flask 3.0+ | Web framework |
| Backend | Flask-CORS | Cross-origin support |
| Database | SQLite 3 | Data persistence |
| API | REST | Communication protocol |
| Format | JSON | Data exchange |

## File Dependencies

```mermaid
graph LR
    A[index.html] --> B[styles.css]
    A --> C[app.js]
    C --> D[Flask API]
    D --> E[database.py]
    D --> F[models.py]
    E --> G[todos.db]
    F --> G
    
    style A fill:#ff9999
    style B fill:#99ccff
    style C fill:#ffcc99
    style D fill:#99ff99
    style E fill:#cc99ff
    style F fill:#ffff99
    style G fill:#cccccc
```

## API Endpoint Structure

```
/api
├── /todos
│   ├── GET     → List all todos
│   ├── POST    → Create new todo
│   └── /:id
│       ├── GET    → Get single todo
│       ├── PUT    → Update todo
│       └── DELETE → Delete todo
```

## Database Schema Visualization

```
┌─────────────────────────────────────┐
│            todos                     │
├─────────────────────────────────────┤
│ id (PK)          INTEGER            │
│ title            TEXT NOT NULL      │
│ description      TEXT                │
│ completed        BOOLEAN DEFAULT 0   │
│ created_at       TIMESTAMP           │
└─────────────────────────────────────┘
```

## Request/Response Flow

```mermaid
graph LR
    A[User Action] --> B{Action Type}
    B -->|Create| C[POST Request]
    B -->|Read| D[GET Request]
    B -->|Update| E[PUT Request]
    B -->|Delete| F[DELETE Request]
    
    C --> G[Flask Handler]
    D --> G
    E --> G
    F --> G
    
    G --> H[Database Operation]
    H --> I[SQL Query]
    I --> J[SQLite]
    J --> K[Response]
    K --> L[JSON Format]
    L --> M[Update UI]
```

## Error Handling Flow

```mermaid
graph TD
    A[API Request] --> B{Valid Request?}
    B -->|Yes| C[Process Request]
    B -->|No| D[400 Bad Request]
    
    C --> E{Resource Exists?}
    E -->|Yes| F[Execute Operation]
    E -->|No| G[404 Not Found]
    
    F --> H{Operation Success?}
    H -->|Yes| I[200/201 Response]
    H -->|No| J[500 Server Error]
    
    D --> K[Return Error JSON]
    G --> K
    J --> K
    I --> L[Return Success JSON]
```

## Development Workflow

1. **Setup Phase**
   - Create directory structure
   - Set up virtual environment
   - Install dependencies

2. **Backend Development**
   - Initialize database
   - Create models
   - Implement API endpoints
   - Test with curl/Postman

3. **Frontend Development**
   - Create HTML structure
   - Style with CSS
   - Implement JavaScript logic
   - Connect to API

4. **Integration Testing**
   - Test all CRUD operations
   - Verify error handling
   - Check responsive design

5. **Documentation**
   - Write README
   - Document API
   - Add code comments
# Todo App Frontend

A modern, responsive todo application frontend built with vanilla JavaScript, HTML, and CSS.

## Features

- ✨ Clean and modern UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- ✅ Create, read, update, and delete todos
- 🎯 Filter todos (All, Active, Completed)
- 📊 Real-time statistics
- 🎨 Smooth animations and transitions
- ⚡ Fast and lightweight (no frameworks)

## Getting Started

### Prerequisites

- Python 3.x (for running the development server)
- Backend API running on `http://localhost:5001`

### Running the Frontend

1. **Start the frontend server:**
   ```bash
   cd frontend
   python -m http.server 8000
   ```

2. **Open in browser:**
   Navigate to `http://localhost:8000`

### Alternative: Open Directly

You can also open `index.html` directly in your browser, but you may encounter CORS issues. Using a local server is recommended.

## Usage

### Adding a Todo
1. Type your todo title in the input field
2. (Optional) Add a description in the textarea
3. Click "Add Todo" or press Enter

### Managing Todos
- **Complete/Uncomplete:** Click the checkbox or the "Done"/"Undo" button
- **Delete:** Click the "Delete" button (confirmation required)
- **Filter:** Use the filter buttons to view All, Active, or Completed todos

### Statistics
The stats section shows:
- **Total:** Total number of todos
- **Active:** Number of incomplete todos
- **Completed:** Number of completed todos

## Project Structure

```
frontend/
├── index.html          # Main HTML structure
├── styles.css          # Responsive CSS styling
├── app.js             # JavaScript for API interactions
└── README.md          # This file
```

## API Integration

The frontend connects to the backend API at `http://localhost:5001/api` with the following endpoints:

- `GET /todos` - Fetch all todos
- `POST /todos` - Create a new todo
- `PUT /todos/:id` - Update a todo
- `DELETE /todos/:id` - Delete a todo

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Breakpoints

- **Desktop:** > 768px
- **Tablet:** 481px - 768px
- **Mobile:** ≤ 480px

## Color Scheme

- Primary: #6366f1 (Indigo)
- Secondary: #8b5cf6 (Purple)
- Success: #10b981 (Green)
- Danger: #ef4444 (Red)
- Warning: #f59e0b (Amber)

## Development

### Modifying the API URL

If your backend runs on a different port, update the `API_BASE_URL` in `app.js`:

```javascript
const API_BASE_URL = 'http://localhost:YOUR_PORT/api';
```

### Customizing Styles

All styles are in `styles.css`. CSS variables are defined in the `:root` selector for easy customization.

## Troubleshooting

### CORS Issues
If you encounter CORS errors:
1. Ensure the backend has CORS enabled (Flask-CORS)
2. Use a local server instead of opening the file directly

### API Connection Failed
1. Verify the backend is running on port 5001
2. Check the browser console for error messages
3. Ensure the API_BASE_URL in app.js is correct

### Todos Not Loading
1. Check browser console for errors
2. Verify backend API is accessible
3. Try the "Try Again" button in the error state

## Made with ❤️ by Bob
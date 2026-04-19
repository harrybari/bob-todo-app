/*
 * ============================================================================
 * TODO APP - FRONTEND JAVASCRIPT
 * ============================================================================
 * 
 * This file handles all the frontend logic for our Todo application.
 * It communicates with the backend API to perform CRUD operations
 * (Create, Read, Update, Delete) on todo items.
 * 
 * Key Concepts Covered:
 * - Async/Await for handling asynchronous operations
 * - Fetch API for making HTTP requests
 * - DOM manipulation for updating the user interface
 * - Event handling for user interactions
 * - State management for tracking application data
 */

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * API_BASE_URL: The base URL for our backend API
 * 
 * This is where our Flask backend is running. All API requests will be
 * sent to this URL with different endpoints appended (e.g., /todos, /todos/1)
 * 
 * Why separate the base URL?
 * - Easy to change if backend moves to a different port or domain
 * - Keeps code DRY (Don't Repeat Yourself)
 * - Makes it simple to switch between development and production environments
 */
const API_BASE_URL = 'http://localhost:5001/api';

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

/**
 * Application State
 * 
 * These variables store the current state of our application:
 * - todos: Array of all todo items fetched from the backend
 * - currentFilter: Which filter is active ('all', 'active', or 'completed')
 * 
 * Why use state?
 * - Single source of truth for our data
 * - Makes it easy to update the UI when data changes
 * - Helps avoid bugs from inconsistent data
 */
let todos = [];
let currentFilter = 'all';

// ============================================================================
// DOM ELEMENT REFERENCES
// ============================================================================

/**
 * DOM Elements
 * 
 * We store references to frequently used DOM elements in variables.
 * This is more efficient than calling document.getElementById() repeatedly.
 * 
 * Why cache DOM elements?
 * - Faster performance (no repeated DOM queries)
 * - Cleaner code (shorter variable names)
 * - Easier to maintain (all elements defined in one place)
 */
const todoTitle = document.getElementById('todoTitle');
const todoDescription = document.getElementById('todoDescription');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const errorMessage = document.getElementById('errorMessage');
const retryBtn = document.getElementById('retryBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize the Application
 * 
 * DOMContentLoaded event fires when the HTML document has been completely
 * loaded and parsed, without waiting for stylesheets, images, etc.
 * 
 * Why wait for DOMContentLoaded?
 * - Ensures all HTML elements exist before we try to access them
 * - Prevents errors from trying to manipulate elements that don't exist yet
 * - Standard practice for JavaScript that manipulates the DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    // Load todos from the backend when the page first loads
    loadTodos();
    
    // Set up all event listeners for user interactions
    setupEventListeners();
});

// ============================================================================
// EVENT LISTENERS
// ============================================================================

/**
 * Setup Event Listeners
 * 
 * This function attaches event listeners to various UI elements.
 * Event listeners "listen" for user actions (clicks, key presses, etc.)
 * and execute code in response.
 * 
 * Why separate event listener setup?
 * - Keeps initialization code organized
 * - Easy to see all user interactions in one place
 * - Makes it simple to add or remove event listeners
 */
function setupEventListeners() {
    // Listen for clicks on the "Add Todo" button
    addBtn.addEventListener('click', handleAddTodo);
    
    // Listen for Enter key press in the title input field
    // This allows users to add todos by pressing Enter (better UX)
    todoTitle.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAddTodo();
    });
    
    // Listen for clicks on the "Try Again" button in error state
    retryBtn.addEventListener('click', loadTodos);
    
    // Set up filter buttons (All, Active, Completed)
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update the current filter based on which button was clicked
            currentFilter = btn.dataset.filter;
            
            // Update button styles to show which filter is active
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Re-render the todo list with the new filter applied
            renderTodos();
        });
    });
}

// ============================================================================
// API COMMUNICATION FUNCTIONS
// ============================================================================

/**
 * Generic API Request Function
 * 
 * This is a reusable function for making HTTP requests to our backend API.
 * It handles common tasks like setting headers and parsing responses.
 * 
 * @param {string} endpoint - The API endpoint (e.g., '/todos', '/todos/1')
 * @param {object} options - Fetch options (method, body, headers, etc.)
 * @returns {Promise} - Resolves with the parsed JSON response
 * 
 * Why use async/await?
 * - Makes asynchronous code look and behave more like synchronous code
 * - Easier to read and understand than callback chains or raw Promises
 * - Better error handling with try/catch blocks
 * 
 * How async/await works:
 * 1. 'async' keyword makes a function return a Promise
 * 2. 'await' pauses execution until the Promise resolves
 * 3. Code after 'await' runs only after the Promise completes
 * 
 * Example flow:
 * 1. Send HTTP request with fetch()
 * 2. Wait for response (await)
 * 3. Check if response is OK
 * 4. Parse JSON from response (await)
 * 5. Return the data
 */
async function apiRequest(endpoint, options = {}) {
    try {
        // Make the HTTP request using the Fetch API
        // fetch() returns a Promise that resolves to a Response object
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                // Tell the server we're sending JSON data
                'Content-Type': 'application/json',
                // Spread any additional headers from options
                ...options.headers
            },
            // Spread any additional options (method, body, etc.)
            ...options
        });

        // Check if the request was successful (status code 200-299)
        if (!response.ok) {
            // If not successful, parse the error message from the response
            const error = await response.json();
            // Throw an error with the message from the backend
            throw new Error(error.error || 'Request failed');
        }

        // Parse and return the JSON response
        // await is needed because .json() returns a Promise
        return await response.json();
        
    } catch (error) {
        // Log the error to the console for debugging
        console.error('API Error:', error);
        // Re-throw the error so calling functions can handle it
        throw error;
    }
}

/**
 * Load All Todos from Backend
 * 
 * Fetches all todos from the backend API and updates the UI.
 * This is called when the page first loads and when we need to refresh the list.
 * 
 * Why async?
 * - API calls take time (network latency)
 * - We don't want to freeze the UI while waiting
 * - async/await lets us write asynchronous code that's easy to read
 * 
 * Error Handling:
 * - try/catch block catches any errors during the API call
 * - If successful: update state and render todos
 * - If failed: show error message to user
 */
async function loadTodos() {
    // Show loading spinner while fetching data
    showLoading();
    
    try {
        // Make GET request to /api/todos endpoint
        // await pauses here until the request completes
        todos = await apiRequest('/todos');
        
        // Hide loading spinner
        hideLoading();
        
        // Update the UI with the fetched todos
        renderTodos();
        
        // Update the statistics (total, active, completed counts)
        updateStats();
        
    } catch (error) {
        // If something went wrong, hide loading and show error message
        hideLoading();
        showError(`Failed to load todos: ${error.message}`);
    }
}

/**
 * Create a New Todo
 * 
 * Sends a POST request to create a new todo item in the backend.
 * 
 * @param {string} title - The todo title (required)
 * @param {string} description - The todo description (optional)
 * @returns {Promise<object>} - The newly created todo object
 * 
 * HTTP Method: POST
 * - POST is used to create new resources
 * - We send the todo data in the request body as JSON
 * - Backend validates the data and saves it to the database
 * - Backend returns the created todo with an ID and timestamp
 * 
 * Why return the new todo?
 * - Backend assigns an ID and timestamp
 * - We need this data to update our local state
 * - Ensures frontend and backend are in sync
 */
async function createTodo(title, description) {
    try {
        // Make POST request with todo data in the body
        const newTodo = await apiRequest('/todos', {
            method: 'POST',
            // Convert JavaScript object to JSON string
            body: JSON.stringify({
                title: title.trim(),
                // Only include description if it's not empty
                description: description.trim() || undefined,
                completed: false
            })
        });
        
        // Add the new todo to the beginning of our local array
        // unshift() adds to the start, so newest todos appear first
        todos.unshift(newTodo);
        
        // Update the UI to show the new todo
        renderTodos();
        
        // Update statistics
        updateStats();
        
        // Return the new todo in case the caller needs it
        return newTodo;
        
    } catch (error) {
        // Show error message to user
        showError(`Failed to create todo: ${error.message}`);
        // Re-throw so the caller knows the operation failed
        throw error;
    }
}

/**
 * Update an Existing Todo
 * 
 * Sends a PUT request to update a todo item in the backend.
 * 
 * @param {number} id - The ID of the todo to update
 * @param {object} updates - Object containing fields to update
 * @returns {Promise<object>} - The updated todo object
 * 
 * HTTP Method: PUT
 * - PUT is used to update existing resources
 * - We send only the fields that need to be updated
 * - Backend merges the updates with existing data
 * - Backend returns the complete updated todo
 * 
 * Partial Updates:
 * - We can update just the title, just completed status, or any combination
 * - Backend handles merging the updates with existing data
 * - This is more efficient than sending the entire todo object
 */
async function updateTodo(id, updates) {
    try {
        // Make PUT request to /api/todos/:id with updates
        const updatedTodo = await apiRequest(`/todos/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
        
        // Find the todo in our local array
        const index = todos.findIndex(t => t.id === id);
        
        // If found, replace it with the updated version from backend
        if (index !== -1) {
            todos[index] = updatedTodo;
        }
        
        // Update the UI to reflect changes
        renderTodos();
        
        // Update statistics (in case completed status changed)
        updateStats();
        
        return updatedTodo;
        
    } catch (error) {
        showError(`Failed to update todo: ${error.message}`);
        throw error;
    }
}

/**
 * Delete a Todo
 * 
 * Sends a DELETE request to remove a todo from the backend.
 * 
 * @param {number} id - The ID of the todo to delete
 * 
 * HTTP Method: DELETE
 * - DELETE is used to remove resources
 * - We only need to send the ID (in the URL)
 * - Backend removes the todo from the database
 * - Backend returns a success message
 * 
 * Why filter instead of splice?
 * - filter() creates a new array without the deleted todo
 * - More functional programming style
 * - Avoids mutating the array in place
 * - Cleaner and less error-prone
 */
async function deleteTodo(id) {
    try {
        // Make DELETE request to /api/todos/:id
        await apiRequest(`/todos/${id}`, {
            method: 'DELETE'
        });
        
        // Remove the todo from our local array
        // filter() keeps all todos except the one with matching ID
        todos = todos.filter(t => t.id !== id);
        
        // Update the UI
        renderTodos();
        
        // Update statistics
        updateStats();
        
    } catch (error) {
        showError(`Failed to delete todo: ${error.message}`);
        throw error;
    }
}

// ============================================================================
// UI UPDATE FUNCTIONS
// ============================================================================

/**
 * Handle Adding a New Todo
 * 
 * This function is called when the user clicks "Add Todo" or presses Enter.
 * It validates the input, creates the todo, and clears the form.
 * 
 * Input Validation:
 * - Check if title is not empty (required field)
 * - Trim whitespace from both ends
 * - Show visual feedback if validation fails
 * 
 * User Experience:
 * - Clear form after successful creation
 * - Focus back to title input for quick entry of multiple todos
 * - Show error border if title is empty
 */
function handleAddTodo() {
    // Get the values from input fields and remove extra whitespace
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();

    // Validate: title is required
    if (!title) {
        // Focus the title input so user knows where to type
        todoTitle.focus();
        
        // Show red border to indicate error
        todoTitle.style.borderColor = 'var(--danger-color)';
        
        // Remove the red border after 2 seconds
        setTimeout(() => {
            todoTitle.style.borderColor = '';
        }, 2000);
        
        // Exit early - don't create the todo
        return;
    }

    // Create the todo (async operation)
    createTodo(title, description)
        .then(() => {
            // Success! Clear the form
            todoTitle.value = '';
            todoDescription.value = '';
            
            // Focus back to title input for next todo
            todoTitle.focus();
        })
        .catch(error => {
            // Error is already handled in createTodo()
            // Just log it here for debugging
            console.error('Error adding todo:', error);
        });
}

/**
 * Render Todos to the DOM
 * 
 * This function updates the todo list in the UI based on current state.
 * It's called whenever todos change or the filter changes.
 * 
 * Rendering Process:
 * 1. Get filtered todos based on current filter
 * 2. Check if list is empty
 * 3. Generate HTML for each todo
 * 4. Insert HTML into the DOM
 * 5. Attach event listeners to interactive elements
 * 
 * Why regenerate HTML?
 * - Simple and reliable
 * - Ensures UI always matches state
 * - Easier than manually updating individual elements
 * 
 * Performance Note:
 * - For large lists (1000+ items), consider virtual scrolling
 * - For this app, regenerating HTML is fast enough
 */
function renderTodos() {
    // Get todos filtered by current filter (all/active/completed)
    const filteredTodos = getFilteredTodos();
    
    // If no todos match the filter, show empty state
    if (filteredTodos.length === 0) {
        todoList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    // Hide empty state since we have todos to show
    emptyState.style.display = 'none';
    
    // Generate HTML for all todos and join into a single string
    // map() transforms each todo into HTML
    // join('') combines all HTML strings into one
    todoList.innerHTML = filteredTodos.map(todo => createTodoElement(todo)).join('');
    
    // Attach event listeners to each todo's interactive elements
    // We need to do this after inserting HTML into the DOM
    filteredTodos.forEach(todo => {
        // Find the todo element by its data-id attribute
        const todoElement = document.querySelector(`[data-id="${todo.id}"]`);
        
        if (todoElement) {
            // Find interactive elements within this todo
            const checkbox = todoElement.querySelector('.todo-checkbox');
            const deleteBtn = todoElement.querySelector('.delete-btn');
            const completeBtn = todoElement.querySelector('.complete-btn, .uncomplete-btn');

            // Attach event listeners
            // When checkbox changes, toggle completed status
            checkbox.addEventListener('change', () => 
                handleToggleComplete(todo.id, checkbox.checked)
            );
            
            // When delete button clicked, delete the todo
            deleteBtn.addEventListener('click', () => 
                handleDelete(todo.id, todoElement)
            );
            
            // When complete/uncomplete button clicked, toggle status
            if (completeBtn) {
                completeBtn.addEventListener('click', () => 
                    handleToggleComplete(todo.id, !todo.completed)
                );
            }
        }
    });
}

/**
 * Create HTML for a Single Todo
 * 
 * Generates the HTML string for a todo item.
 * Uses template literals (backticks) for multi-line strings with variables.
 * 
 * @param {object} todo - The todo object to render
 * @returns {string} - HTML string for the todo
 * 
 * Template Literals:
 * - Use backticks (`) instead of quotes
 * - Can span multiple lines
 * - Can embed variables with ${variable}
 * - Can embed expressions with ${expression}
 * 
 * Security:
 * - escapeHtml() prevents XSS attacks
 * - Never insert user input directly into HTML
 * - Always sanitize/escape user-provided content
 */
function createTodoElement(todo) {
    // Format the creation date for display
    const date = new Date(todo.created_at);
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    // Return HTML string using template literal
    // ${} syntax embeds JavaScript expressions in the string
    return `
        <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <div class="todo-header">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                >
                <div class="todo-content">
                    <div class="todo-title">${escapeHtml(todo.title)}</div>
                    ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
                    <div class="todo-meta">
                        <span class="todo-date">
                            📅 ${formattedDate}
                        </span>
                    </div>
                </div>
                <div class="todo-actions">
                    ${todo.completed 
                        ? '<button class="action-btn uncomplete-btn">↩️ Undo</button>'
                        : '<button class="action-btn complete-btn">✓ Done</button>'
                    }
                    <button class="action-btn delete-btn">🗑️ Delete</button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Handle Toggling Todo Completion Status
 * 
 * Called when user clicks checkbox or complete/uncomplete button.
 * Updates the todo's completed status in the backend.
 * 
 * @param {number} id - The todo ID
 * @param {boolean} completed - New completed status
 * 
 * Why separate function?
 * - Same logic used by checkbox and button
 * - Keeps code DRY (Don't Repeat Yourself)
 * - Easy to modify behavior in one place
 */
function handleToggleComplete(id, completed) {
    // Update the todo with new completed status
    updateTodo(id, { completed });
}

/**
 * Handle Deleting a Todo
 * 
 * Called when user clicks the delete button.
 * Shows confirmation dialog and animates removal.
 * 
 * @param {number} id - The todo ID
 * @param {HTMLElement} element - The todo's DOM element
 * 
 * User Experience:
 * - Confirm before deleting (prevent accidents)
 * - Animate removal (smooth transition)
 * - Wait for animation before actually removing
 * 
 * Why animate?
 * - Provides visual feedback
 * - Makes the app feel more polished
 * - Helps user understand what happened
 */
function handleDelete(id, element) {
    // Show confirmation dialog
    // confirm() returns true if user clicks OK, false if Cancel
    if (confirm('Are you sure you want to delete this todo?')) {
        // Add fade-out animation class
        element.classList.add('fade-out');
        
        // Wait for animation to complete (300ms) before deleting
        setTimeout(() => {
            deleteTodo(id);
        }, 300);
    }
}

/**
 * Get Filtered Todos
 * 
 * Returns todos filtered by the current filter setting.
 * 
 * @returns {Array} - Filtered array of todos
 * 
 * Filter Options:
 * - 'all': Show all todos
 * - 'active': Show only incomplete todos
 * - 'completed': Show only completed todos
 * 
 * Array.filter():
 * - Creates a new array with elements that pass a test
 * - Test is defined by a callback function
 * - Original array is not modified
 */
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            // Return only todos where completed is false
            return todos.filter(t => !t.completed);
        case 'completed':
            // Return only todos where completed is true
            return todos.filter(t => t.completed);
        default:
            // Return all todos
            return todos;
    }
}

/**
 * Update Statistics Display
 * 
 * Calculates and displays todo statistics (total, active, completed).
 * Called whenever todos change.
 * 
 * Array.filter():
 * - Used to count todos matching a condition
 * - .length gives us the count
 * - Efficient for small to medium arrays
 */
function updateStats() {
    // Total number of todos
    const total = todos.length;
    
    // Count incomplete todos
    const active = todos.filter(t => !t.completed).length;
    
    // Count completed todos
    const completed = todos.filter(t => t.completed).length;

    // Update the DOM with new counts
    totalCount.textContent = total;
    activeCount.textContent = active;
    completedCount.textContent = completed;
}

// ============================================================================
// UI STATE FUNCTIONS
// ============================================================================

/**
 * Show Loading State
 * 
 * Displays loading spinner while fetching data from backend.
 * Hides other states (todos, empty, error).
 * 
 * Why show loading state?
 * - Provides feedback that something is happening
 * - Prevents user confusion during network requests
 * - Standard UX practice for async operations
 */
function showLoading() {
    loadingState.style.display = 'block';
    todoList.style.display = 'none';
    emptyState.style.display = 'none';
    errorState.style.display = 'none';
}

/**
 * Hide Loading State
 * 
 * Hides loading spinner and shows todo list.
 * Called after data is successfully loaded.
 */
function hideLoading() {
    loadingState.style.display = 'none';
    todoList.style.display = 'flex';
}

/**
 * Show Error State
 * 
 * Displays error message when something goes wrong.
 * Hides other states and shows retry button.
 * 
 * @param {string} message - Error message to display
 * 
 * Error Handling Best Practices:
 * - Show user-friendly error messages
 * - Provide way to retry (retry button)
 * - Log technical details to console for debugging
 * - Don't expose sensitive information in error messages
 */
function showError(message) {
    errorMessage.textContent = message;
    errorState.style.display = 'block';
    todoList.style.display = 'none';
    emptyState.style.display = 'none';
    loadingState.style.display = 'none';
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Escape HTML Special Characters
 * 
 * Prevents XSS (Cross-Site Scripting) attacks by escaping HTML.
 * Converts special characters to HTML entities.
 * 
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text safe for HTML insertion
 * 
 * Security Importance:
 * - User input could contain malicious HTML/JavaScript
 * - Without escaping, attackers could inject scripts
 * - This function makes user input safe to display
 * 
 * How it works:
 * 1. Create a temporary div element
 * 2. Set textContent (automatically escapes HTML)
 * 3. Read innerHTML (gets escaped version)
 * 
 * Example:
 * Input:  "<script>alert('XSS')</script>"
 * Output: "<script>alert('XSS')</script>"
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================================
// PROGRESSIVE WEB APP (PWA) SUPPORT
// ============================================================================

/**
 * Service Worker Registration (Optional)
 * 
 * Service workers enable offline functionality and caching.
 * Commented out by default - uncomment to enable PWA features.
 * 
 * What is a Service Worker?
 * - JavaScript that runs in the background
 * - Can intercept network requests
 * - Enables offline functionality
 * - Can cache resources for faster loading
 * 
 * Why optional?
 * - Adds complexity
 * - Not needed for basic functionality
 * - Can be added later as an enhancement
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

/*
 * ============================================================================
 * END OF FILE
 * ============================================================================
 * 
 * Summary of Key Concepts:
 * 
 * 1. Async/Await: Makes asynchronous code easier to read and write
 * 2. Fetch API: Modern way to make HTTP requests
 * 3. REST API: Standard way to communicate with backend (GET, POST, PUT, DELETE)
 * 4. State Management: Keeping track of application data
 * 5. DOM Manipulation: Updating the user interface
 * 6. Event Handling: Responding to user interactions
 * 7. Error Handling: Gracefully handling failures
 * 8. Security: Preventing XSS attacks with input sanitization
 * 
 * Next Steps for Learning:
 * - Study the Fetch API documentation
 * - Learn about Promises and async/await in depth
 * - Explore REST API design principles
 * - Practice DOM manipulation techniques
 * - Learn about modern JavaScript (ES6+) features
 */

// Made with Bob

import pytest
import json
from app import app, db
from models import Todo
from datetime import datetime


@pytest.fixture
def client():
    """Create a test client for the Flask app"""
    app.config['TESTING'] = True
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
        yield client
        with app.app_context():
            db.drop_all()


@pytest.fixture
def sample_todo(client):
    """Create a sample todo for testing"""
    with app.app_context():
        todo = Todo(
            title='Test Todo',
            description='Test Description',
            completed=False
        )
        db.session.add(todo)
        db.session.commit()
        todo_id = todo.id
    return todo_id


class TestHealthEndpoint:
    """Tests for the health check endpoint"""
    
    def test_health_check(self, client):
        """Test health check endpoint returns 200"""
        response = client.get('/api/health')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['status'] == 'healthy'
        assert 'message' in data


class TestGetTodos:
    """Tests for GET /api/todos endpoint"""
    
    def test_get_todos_empty(self, client):
        """Test getting todos when database is empty"""
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data == []
    
    def test_get_todos_with_data(self, client, sample_todo):
        """Test getting todos when database has data"""
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert len(data) == 1
        assert data[0]['title'] == 'Test Todo'
        assert data[0]['description'] == 'Test Description'
        assert data[0]['completed'] is False
        assert 'id' in data[0]
        assert 'created_at' in data[0]
    
    def test_get_todos_multiple(self, client):
        """Test getting multiple todos"""
        with app.app_context():
            todo1 = Todo(title='Todo 1', completed=False)
            todo2 = Todo(title='Todo 2', completed=True)
            todo3 = Todo(title='Todo 3', description='Description 3', completed=False)
            db.session.add_all([todo1, todo2, todo3])
            db.session.commit()
        
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert len(data) == 3


class TestGetSingleTodo:
    """Tests for GET /api/todos/<id> endpoint"""
    
    def test_get_single_todo_success(self, client, sample_todo):
        """Test getting a single todo by ID"""
        response = client.get(f'/api/todos/{sample_todo}')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['id'] == sample_todo
        assert data['title'] == 'Test Todo'
        assert data['description'] == 'Test Description'
    
    def test_get_single_todo_not_found(self, client):
        """Test getting a non-existent todo"""
        response = client.get('/api/todos/9999')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'


class TestCreateTodo:
    """Tests for POST /api/todos endpoint"""
    
    def test_create_todo_success(self, client):
        """Test creating a new todo with valid data"""
        todo_data = {
            'title': 'New Todo',
            'description': 'New Description',
            'completed': False
        }
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['title'] == 'New Todo'
        assert data['description'] == 'New Description'
        assert data['completed'] is False
        assert 'id' in data
        assert 'created_at' in data
    
    def test_create_todo_minimal(self, client):
        """Test creating a todo with only required fields"""
        todo_data = {'title': 'Minimal Todo'}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['title'] == 'Minimal Todo'
        assert data['description'] is None
        assert data['completed'] is False
    
    def test_create_todo_with_completed_true(self, client):
        """Test creating a todo with completed=True"""
        todo_data = {
            'title': 'Completed Todo',
            'completed': True
        }
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['completed'] is True
    
    def test_create_todo_missing_title(self, client):
        """Test creating a todo without title"""
        todo_data = {'description': 'No title'}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 400
        data = json.loads(response.data)
        assert 'error' in data
        assert 'Title is required' in data['error']
    
    def test_create_todo_empty_title(self, client):
        """Test creating a todo with empty title"""
        todo_data = {'title': '   '}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 400
        data = json.loads(response.data)
        assert 'error' in data
    
    def test_create_todo_no_data(self, client):
        """Test creating a todo with no JSON data"""
        response = client.post('/api/todos',
                              data='',
                              content_type='application/json')
        # Empty data causes 500 error due to JSON parsing
        assert response.status_code == 500
        data = json.loads(response.data)
        assert 'error' in data
    
    def test_create_todo_empty_description(self, client):
        """Test creating a todo with empty description (should be None)"""
        todo_data = {
            'title': 'Todo with empty desc',
            'description': '   '
        }
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['description'] is None


class TestUpdateTodo:
    """Tests for PUT /api/todos/<id> endpoint"""
    
    def test_update_todo_title(self, client, sample_todo):
        """Test updating todo title"""
        update_data = {'title': 'Updated Title'}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'Updated Title'
        assert data['description'] == 'Test Description'
    
    def test_update_todo_description(self, client, sample_todo):
        """Test updating todo description"""
        update_data = {'description': 'Updated Description'}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['description'] == 'Updated Description'
        assert data['title'] == 'Test Todo'
    
    def test_update_todo_completed(self, client, sample_todo):
        """Test updating todo completed status"""
        update_data = {'completed': True}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['completed'] is True
    
    def test_update_todo_all_fields(self, client, sample_todo):
        """Test updating all todo fields"""
        update_data = {
            'title': 'Completely Updated',
            'description': 'New Description',
            'completed': True
        }
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'Completely Updated'
        assert data['description'] == 'New Description'
        assert data['completed'] is True
    
    def test_update_todo_not_found(self, client):
        """Test updating a non-existent todo"""
        update_data = {'title': 'Updated'}
        response = client.put('/api/todos/9999',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'
    
    def test_update_todo_empty_title(self, client, sample_todo):
        """Test updating todo with empty title"""
        update_data = {'title': '   '}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 400
        data = json.loads(response.data)
        assert 'error' in data
        assert 'Title cannot be empty' in data['error']
    
    def test_update_todo_clear_description(self, client, sample_todo):
        """Test clearing todo description"""
        update_data = {'description': ''}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['description'] is None
    
    def test_update_todo_completed_false(self, client):
        """Test updating completed from True to False"""
        with app.app_context():
            todo = Todo(title='Completed Todo', completed=True)
            db.session.add(todo)
            db.session.commit()
            todo_id = todo.id
        
        update_data = {'completed': False}
        response = client.put(f'/api/todos/{todo_id}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['completed'] is False


class TestDeleteTodo:
    """Tests for DELETE /api/todos/<id> endpoint"""
    
    def test_delete_todo_success(self, client, sample_todo):
        """Test deleting an existing todo"""
        response = client.delete(f'/api/todos/{sample_todo}')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert 'message' in data
        assert 'deleted successfully' in data['message']
        
        # Verify todo is actually deleted
        get_response = client.get(f'/api/todos/{sample_todo}')
        assert get_response.status_code == 404
    
    def test_delete_todo_not_found(self, client):
        """Test deleting a non-existent todo"""
        response = client.delete('/api/todos/9999')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'
    
    def test_delete_todo_verify_list(self, client):
        """Test that deleted todo is removed from list"""
        # Create multiple todos
        with app.app_context():
            todo1 = Todo(title='Todo 1')
            todo2 = Todo(title='Todo 2')
            db.session.add_all([todo1, todo2])
            db.session.commit()
            todo1_id = todo1.id
        
        # Delete one todo
        client.delete(f'/api/todos/{todo1_id}')
        
        # Verify only one todo remains
        response = client.get('/api/todos')
        data = json.loads(response.data)
        assert len(data) == 1
        assert data[0]['title'] == 'Todo 2'


class TestEdgeCases:
    """Tests for edge cases and error scenarios"""
    
    def test_invalid_json_post(self, client):
        """Test POST with invalid JSON"""
        response = client.post('/api/todos',
                              data='invalid json',
                              content_type='application/json')
        assert response.status_code in [400, 500]
    
    def test_invalid_json_put(self, client, sample_todo):
        """Test PUT with invalid JSON"""
        response = client.put(f'/api/todos/{sample_todo}',
                             data='invalid json',
                             content_type='application/json')
        assert response.status_code in [400, 500]
    
    def test_todo_ordering(self, client):
        """Test that todos are ordered by created_at descending"""
        with app.app_context():
            # Create todos with slight delay
            todo1 = Todo(title='First Todo')
            db.session.add(todo1)
            db.session.commit()
            
            todo2 = Todo(title='Second Todo')
            db.session.add(todo2)
            db.session.commit()
            
            todo3 = Todo(title='Third Todo')
            db.session.add(todo3)
            db.session.commit()
        
        response = client.get('/api/todos')
        data = json.loads(response.data)
        
        # Most recent should be first
        assert data[0]['title'] == 'Third Todo'
        assert data[1]['title'] == 'Second Todo'
        assert data[2]['title'] == 'First Todo'


if __name__ == '__main__':
    pytest.main([__file__, '-v', '--cov=app', '--cov-report=term-missing'])

# Made with Bob



class TestDatabaseErrors:
    """Tests for database error scenarios"""
    
    def test_get_todos_database_error(self, client, monkeypatch):
        """Test GET /api/todos with database error"""
        def mock_query_error(*args, **kwargs):
            raise Exception("Database connection error")
        
        with app.app_context():
            monkeypatch.setattr('app.Todo.query', mock_query_error)
            response = client.get('/api/todos')
            assert response.status_code == 500
            data = json.loads(response.data)
            assert 'error' in data
    
    def test_create_todo_database_error(self, client, monkeypatch):
        """Test POST /api/todos with database commit error"""
        def mock_commit_error():
            raise Exception("Database commit failed")
        
        with app.app_context():
            monkeypatch.setattr('app.db.session.commit', mock_commit_error)
            todo_data = {'title': 'Test Todo'}
            response = client.post('/api/todos',
                                  data=json.dumps(todo_data),
                                  content_type='application/json')
            assert response.status_code == 500
            data = json.loads(response.data)
            assert 'error' in data
    
    def test_update_todo_database_error(self, client, sample_todo, monkeypatch):
        """Test PUT /api/todos/<id> with database commit error"""
        def mock_commit_error():
            raise Exception("Database commit failed")
        
        with app.app_context():
            monkeypatch.setattr('app.db.session.commit', mock_commit_error)
            update_data = {'title': 'Updated Title'}
            response = client.put(f'/api/todos/{sample_todo}',
                                 data=json.dumps(update_data),
                                 content_type='application/json')
            assert response.status_code == 500
            data = json.loads(response.data)
            assert 'error' in data
    
    def test_delete_todo_database_error(self, client, sample_todo, monkeypatch):
        """Test DELETE /api/todos/<id> with database commit error"""
        def mock_commit_error():
            raise Exception("Database commit failed")
        
        with app.app_context():
            monkeypatch.setattr('app.db.session.commit', mock_commit_error)
            response = client.delete(f'/api/todos/{sample_todo}')
            assert response.status_code == 500
            data = json.loads(response.data)
            assert 'error' in data
    

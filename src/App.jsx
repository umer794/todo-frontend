import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch todos from backend
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/todos`);
      setTodos(response.data);
    } catch (error) {
      console.log('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add new todo
  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await axios.post(`${API_BASE_URL}/api/todos`, {
        title,
        description
      });
      setTitle('');
      setDescription('');
      fetchTodos();
    } catch (error) {
      console.log('Error adding todo:', error);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/todos/${id}`);
      fetchTodos();
    } catch (error) {
      console.log('Error deleting todo:', error);
    }
  };

  // Update todo
  const updateTodo = async (id) => {
    try {
      await axios.put(`${API_BASE_URL}/api/todos/${id}`, {
        title: editTitle
      });
      setEditingId(null);
      setEditTitle('');
      fetchTodos();
    } catch (error) {
      console.log('Error updating todo:', error);
    }
  };

  // Toggle complete status
  const toggleComplete = async (id, completed) => {
    try {
      await axios.put(`${API_BASE_URL}/api/todos/${id}`, {
        completed: !completed
      });
      fetchTodos();
    } catch (error) {
      console.log('Error updating todo:', error);
    }
  };

  // Delete all todos
  const deleteAllTodos = async () => {
    if (window.confirm('Are you sure you want to delete ALL todos?')) {
      try {
        await axios.delete(`${API_BASE_URL}/api/todos`);
        fetchTodos();
      } catch (error) {
        console.log('Error deleting all todos:', error);
      }
    }
  };

  // Filter todos based on search
  const filteredTodos = todos.filter(todo =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 md:py-8 px-3 md:px-4">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
            🚀 Todo App
          </h1>
          <p className="text-gray-600 text-sm md:text-base">Manage your tasks efficiently</p>
        </div>

        {/* Stats Card */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4 md:mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 text-center">
            <div>
              <div className="text-xl md:text-2xl font-bold text-blue-600">{todos.length}</div>
              <div className="text-xs md:text-sm text-gray-500">Total</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold text-green-600">
                {todos.filter(t => t.completed).length}
              </div>
              <div className="text-xs md:text-sm text-gray-500">Completed</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold text-orange-600">
                {todos.filter(t => !t.completed).length}
              </div>
              <div className="text-xs md:text-sm text-gray-500">Pending</div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4 md:mb-6">
          <div className="flex items-center space-x-3">
            <div className="text-gray-400">
              🔍
            </div>
            <input
              type="text"
              placeholder="Search your todos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-2 md:p-3 border-0 focus:ring-0 text-base md:text-lg placeholder-gray-400"
            />
          </div>
        </div>

        {/* Add Todo Form */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-4 md:mb-6">
          <form onSubmit={addTodo}>
            <div className="space-y-3 md:space-y-4">
              <input
                type="text"
                placeholder="✏️ What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 md:p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base md:text-lg"
                required
              />
              <input
                type="text"
                placeholder="📝 Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 md:p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 md:p-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 font-semibold text-base md:text-lg shadow-lg"
              >
                ➕ Add New Todo
              </button>
            </div>
          </form>
        </div>

        {/* Todo List */}
        <div className="space-y-3 md:space-y-4">
          {loading ? (
            <div className="text-center py-6 md:py-8">
              <div className="animate-spin rounded-full h-10 md:h-12 w-10 md:w-12 border-b-2 border-blue-500 mx-auto"></div>
              <p className="text-gray-500 mt-2 text-sm md:text-base">Loading todos...</p>
            </div>
          ) : filteredTodos.length > 0 ? (
            filteredTodos.map(todo => (
              <div key={todo._id} className={`bg-white rounded-xl shadow-lg p-4 md:p-6 transition-all duration-200 hover:shadow-xl ${
                todo.completed ? 'border-l-4 border-green-500' : 'border-l-4 border-blue-500'
              }`}>
                
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                  {/* Left side - Content */}
                  <div className="flex items-start space-x-3 md:space-x-4 flex-1 mb-3 sm:mb-0">
                    {/* Complete Toggle */}
                    <button
                      onClick={() => toggleComplete(todo._id, todo.completed)}
                      className={`w-5 h-5 md:w-6 md:h-6 rounded-full border-2 flex items-center justify-center mt-1 flex-shrink-0 ${
                        todo.completed 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300 hover:border-green-500'
                      }`}
                    >
                      {todo.completed && '✓'}
                    </button>
                    
                    {/* Todo Content */}
                    <div className="flex-1 min-w-0">
                      {editingId === todo._id ? (
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && updateTodo(todo._id)}
                          className="w-full text-base md:text-lg font-semibold border-b-2 border-blue-500 focus:outline-none pb-1"
                          autoFocus
                        />
                      ) : (
                        <div>
                          <h3 className={`text-base md:text-lg font-semibold break-words ${
                            todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
                          }`}>
                            {todo.title}
                          </h3>
                          {todo.description && (
                            <p className="text-gray-600 mt-1 text-sm md:text-base break-words">{todo.description}</p>
                          )}
                          <p className="text-xs text-gray-400 mt-2">
                            Created: {new Date(todo.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right side - Actions */}
                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    {/* Edit Button */}
                    {editingId === todo._id ? (
                      <button
                        onClick={() => updateTodo(todo._id)}
                        className="bg-green-500 text-white px-3 py-2 text-sm md:text-base rounded-lg hover:bg-green-600 transition-colors"
                      >
                        ✅ Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingId(todo._id);
                          setEditTitle(todo.title);
                        }}
                        className="bg-yellow-500 text-white px-3 py-2 text-sm md:text-base rounded-lg hover:bg-yellow-600 transition-colors"
                      >
                        ✏️ Edit
                      </button>
                    )}
                    
                    {/* Delete Button */}
                    <button
                      onClick={() => deleteTodo(todo._id)}
                      className="bg-red-500 text-white px-3 py-2 text-sm md:text-base rounded-lg hover:bg-red-600 transition-colors"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 md:py-12 bg-white rounded-xl shadow-lg">
              <div className="text-4xl md:text-6xl mb-3 md:mb-4">📝</div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">
                {search ? 'No todos found' : 'No todos yet'}
              </h3>
              <p className="text-gray-500 text-sm md:text-base">
                {search ? 'Try a different search term' : 'Add your first todo above!'}
              </p>
            </div>
          )}
        </div>

        {/* Delete All Button */}
        {todos.length > 0 && (
          <div className="mt-6 md:mt-8 text-center">
            <button
              onClick={deleteAllTodos}
              className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-lg hover:from-red-600 hover:to-pink-700 transition-all duration-200 font-semibold text-sm md:text-base shadow-lg"
            >
              🗑️ Delete All Todos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
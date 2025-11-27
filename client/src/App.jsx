import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (err) {
      setError('Erreur lors du chargement des tâches');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    
    if (!newTask.trim()) {
      return;
    }

    try {
      setError(null);
      const response = await axios.post(API_URL, { title: newTask.trim() });
      setTasks([...tasks, response.data]);
      setNewTask('');
    } catch (err) {
      setError('Erreur lors de l\'ajout de la tâche');
      console.error('Error adding task:', err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError(null);
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      setError('Erreur lors de la suppression de la tâche');
      console.error('Error deleting task:', err);
    }
  };

  const handleToggleComplete = async (id) => {
    try {
      setError(null);
      const response = await axios.patch(`${API_URL}/${id}`);
      setTasks(tasks.map(task => 
        task._id === id ? response.data : task
      ));
    } catch (err) {
      setError('Erreur lors de la mise à jour de la tâche');
      console.error('Error toggling task:', err);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Liste des tâches</h1>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleAddTask} className="task-form">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Ajouter une nouvelle tâche..."
            className="task-input"
          />
          <button type="submit" className="add-button">
            Ajouter
          </button>
        </form>

        {loading ? (
          <div className="loading">Chargement...</div>
        ) : tasks.length === 0 ? (
          <div className="no-tasks">Aucune tâche à afficher</div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li 
                key={task._id} 
                className={`task-item ${task.completed ? 'completed' : ''}`}
              >
                <div className="task-content">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleComplete(task._id)}
                    className="task-checkbox"
                  />
                  <span className="task-title">{task.title}</span>
                </div>
                <button
                  onClick={() => handleDeleteTask(task._id)}
                  className="delete-button"
                >
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;


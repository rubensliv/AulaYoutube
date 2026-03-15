import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:8000/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    } catch (error) {
      console.error("Erro ao buscar tarefas:", error);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTask })
      });
      if (response.ok) {
        const task = await response.json();
        setTasks([...tasks, task]);
        setNewTask('');
      }
    } catch (error) {
      console.error("Erro ao criar tarefa:", error);
    }
  };

  const toggleTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'PUT' });
      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(tasks.map(t => t.id === id ? updatedTask : t));
      }
    } catch (error) {
      console.error("Erro ao atualizar tarefa:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setTasks(tasks.filter(t => t.id !== id));
      }
    } catch (error) {
      console.error("Erro ao deletar tarefa:", error);
    }
  };

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>Gestão de Tarefas</h1>
        <form onSubmit={addTask} className="task-form">
          <input 
            type="text" 
            value={newTask} 
            onChange={(e) => setNewTask(e.target.value)} 
            placeholder="Nova tarefa..."
          />
          <button type="submit">Adicionar</button>
        </form>
        
        <ul className="task-list">
          {tasks.length === 0 && <p className="empty-msg">Nenhuma tarefa encontrada.</p>}
          {tasks.map(task => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <span onClick={() => toggleTask(task.id)}>{task.title}</span>
              <button onClick={() => deleteTask(task.id)} className="delete-btn">Excluir</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

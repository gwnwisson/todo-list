import { useCallback, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    'Créer mon portfolio',
    "M'entraîner sur Linux",
    'Ranger mes dossiers en dev',
  ])
  const [newTask, setNewTask] = useState('')

  const handleAddTask = useCallback(() => {
    const newTasks = [...tasks, newTask]
    setTasks(newTasks);
  }, [tasks, newTask]);

  const handleChangeTaskName = useCallback((e) => {
    setNewTask(e.target.value);
  }, []);

  return (
    <>
      <div className="tasks">
        <h1 className="title">My Tasks</h1>
        <ul>
          {tasks.map((t, key) => (
              <li key={key} className="task">{t}</li>
          ))}
        </ul>
        <div className="task-add">
          <input 
            className="form" 
            type="text" 
            placeholder="Nouvelle tâche" 
            value={newTask} 
            onChange={handleChangeTaskName} 
          />
          <button className="btn-form" type="submit" onClick={handleAddTask}>Ajouter</button>
        </div>
      </div>

    </>
  )
}

export default App

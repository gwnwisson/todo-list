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

// setTasks([...tasks, newTask]); = ... prend toutes les valeurs de tasks et les ajoute dans un nouveau tableau auquel on ajoute newTask
// setNewTask(''); = on vide le champ une fois la tâche ajoutée
// [newTask, tasks, setTasks] = on ajoute les dépendances pour que useCallback sache quand recréer la fonction
  const handleAddTask = useCallback(() => { {
      setTasks([...tasks, newTask]);
      setNewTask('{newTask}');
    }
  }, [newTask, tasks, setTasks]);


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
          <input className="form" type="text" placeholder="Nouvelle tâche" />
          <button className="btn-form" type="submit" onClick={handleAddTask}>Ajouter</button>
        </div>
      </div>

    </>
  )
}

export default App

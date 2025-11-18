import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [task, setTask] = useState(0)

  return (
    <>
      <div className="tasks">
        <h1 className="title">My Tasks</h1>
        <ul>
          <li className="task">Créer mon portfolio</li>
          <li className="task">M'entraîner sur Linux</li>
          <li className="task">Ranger mes dossiers en dev</li>
        </ul>
          <div className="task-add">
            <input  className ="form" type="text" placeholder="Nouvelle tâche" />
            <button className = "btn-form"type="submit">Ajouter</button>
          </div>
      </div>

    </>
  )
}

export default App

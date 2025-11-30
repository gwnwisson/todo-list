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

  // entourée de useCallback pour que React mémorise cette fonction et ne la recrée que si certaines valeurs changent (ici tasks ou newTask).
  const [newTask, setNewTask] = useState('')

// crées une nouvelle variable locale newTasks.
// ...tasks = on copie toutes les anciennes tâches.
// newTask = la nouvelle tâche saisie par l’utilisateur.
// [...tasks, newTask] = nouveau tableau avec :
// → toutes les anciennes tâches
// → + la nouvelle à la fin

// handle veut dire “gérer” / “s’occuper de”. Ce sont juste des fonctions qui réagissent aux actions de l’utilisateur. 
  const handleAddTask = useCallback(() => {
    const newTasks = [...tasks, newTask]
    setTasks(newTasks)
    setNewTask('');
  }, [tasks, newTask]);


//   dis à useCallback :
// → [] = cette fonction ne dépend de rien → React la crée une seule fois.
  const handleChangeTaskName = useCallback((e) => {
    setNewTask(e.target.value);
  }, []);

  return (
    <>
      <div className="tasks">
        <h1 className="title">My Tasks</h1>
        <ul>
          {/* .map parcourt le tableau tasks.
          Pour chaque élément t (une tâche), avec son index key, on retourne un */}
          {tasks.map((t, key) => (
        //key={key} = une clé unique pour que React identifie chaque élément de la liste (ici, tu utilises l’index).
        // className="task" = classe CSS pour le style.
        // {t} = le texte de la tâche (chaîne du tableau).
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

import { useCallback, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  })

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
    localStorage.setItem("tasks", JSON.stringify([...tasks, newTask]));
    const newTasks = [...tasks, newTask]
    setTasks(newTasks)
    setNewTask('');
  }, [tasks, newTask]);


//   dis à useCallback :
// → [] = cette fonction ne dépend de rien → React la crée une seule fois.
  const handleChangeTaskName = useCallback((e) => {
    setNewTask(e.target.value);
  }, []);     

  // index est l’indice de la tâche à supprimer.
  // tasks.filter((_, i) => i !== index) = on crée un nouveau tableau sans la tâche à l’indice index.
  // !== signifie “différent de”.
  // (_ , i) veut dire qu’on n’utilise pas le 1er argument (la tâche), seulement le 2e (l’indice i).

  const handleDeleteTask = useCallback((index) => {
    const newTasks = tasks.filter((_, i) => i !== index)
    setTasks(newTasks)
    localStorage.setItem("tasks", JSON.stringify(newTasks))
  }, [tasks])

  return (
    <>
      <div className="tasks">
        <h1 className="title">My Tasks</h1>
        <ul>
          {/* .map parcourt le tableau tasks.
          Pour chaque élément t (une tâche), avec son index key, on retourne un */}
          {tasks.map((t, index) => (
        // key={index} = une clé (ici l'index) — si possible, préférez un id stable.
        // className="task" = classe CSS pour le style.
        // {t} = le texte de la tâche (chaîne du tableau).
              <li key={index} className="task">
                {/* Affiche le texte de la tâche, index veut dire l'indice de la tâche dans le tableau et donc l'identifiant unique de la tâche */}
                {t} 
                <button type="button" className="btn-delete" onClick={() => handleDeleteTask(index)}>Supprimer</button>
              </li>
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

# Rappel simple : React — props, map, useMemo, useCallback, inputs contrôlés

Ce petit rappel explique, de façon claire et minimale, quelques notions utiles en React.

**Props :**
- Définition : valeurs passées d'un composant parent à un composant enfant.
- Usage : lire les props dans le composant enfant via les paramètres (`function Child({ value }) { ... }`).

Exemple :
```jsx
function Greeting({ name }) {
  return <div>Bonjour, {name} !</div>
}

// Parent
<Greeting name="Gwen" />
```

**Afficher une liste : `map` et `key`**
- Utiliser `array.map()` pour transformer un tableau en éléments JSX.
- Toujours définir `key` unique pour chaque élément (id idéalement) pour aider React à réconcilier.

Exemple :
```jsx
const tasks = ['A', 'B']
return (
  <ul>
    {tasks.map((t, i) => (
      <li key={i}>{t}</li>
    ))}
  </ul>
)
```

**Inputs contrôlés**
- L'état (`useState`) contient la valeur de l'input.
- L'input affiche `value={state}` et met à jour avec `onChange`.

Exemple :
```jsx
const [text, setText] = useState('')
<input value={text} onChange={e => setText(e.target.value)} />
```

**`useMemo` — mémoïser une valeur calculée**
- Utilité : éviter de recalculer une valeur lourde si ses dépendances n'ont pas changé.
- Syntaxe : `const x = useMemo(() => calc(a, b), [a, b])`.

Exemple :
```jsx
const expensive = useMemo(() => bigCalculation(items), [items])
```

**`useCallback` — mémoïser une fonction**
- Utilité : garder la même référence de fonction entre les rendus, utile quand on passe des callbacks à des enfants (évite re-render ou réexécution d'effets).
- Syntaxe : `const onClick = useCallback(() => { ... }, [deps])`.

Exemple :
```jsx
const handleAdd = useCallback(() => {
  setItems(prev => [...prev, newItem])
}, [newItem])
```

**Passer un callback en `prop`**
- Le parent fournit la fonction : `<Child onAdd={handleAdd} />`.
- L'enfant l'appelle : `props.onAdd()` (ou via destructuring).

Exemple court combiné :
```jsx
function Parent() {
  const [items, setItems] = useState(['a'])
  const [text, setText] = useState('')

  const add = useCallback(() => {
    if (!text.trim()) return
    setItems(s => [...s, text.trim()])
    setText('')
  }, [text])

  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={add}>Ajouter</button>
      <ul>{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
    </div>
  )
}
```

Conseils simples :
- Commencez sans `useMemo`/`useCallback` : n'ajoutez-les que si vous voyez un problème de performance.
- Utilisez des `key` stables (id) pour les listes.
- Préférez passer des callbacks via props pour que les enfants notifient le parent (lift state up).


UseState = stocher une donnée

```jsx
const [names, setNames] = useState([]);
const [newName, setNewName] = useState("");
```

useCallBack = mémoriser une fonction

```jsx
const handleAdd = useCallback(() => {
  setNames([...names, newName]);
  setNewName("");
}, [names, newName]);
```

localStorage =  sauvegarder / récupérer

Lire
```jsx
localStorage.getItem("key");
```

Ecrire 
```jsx
localStorage.setItem("key", JSON.stringify(value));
```

Lire tableau
```jsx
JSON.parse(localStorage.getItem("key"));
```

map() = afficher une liste

```jsx
{names.map((n, i) => <li key={i}>{n}</li>)}
```

```jsx
items.map((item, index) => (
  <li key={index}>{item}</li>
));
```

filter () =  suppr un élément

```jsx
const handleDelete = useCallback((i) => {
  setNames(names.filter((_, index) => index !== i));
}, [names]);
```

input contrôlé = valeur + onChage reliés au state

```jsx
<input value={newName} onChange={(e) => setNewName(e.target.value)} />
```

```jsx
<input
  value={stateValue}
  onChange={(e) => setStateValue(e.target.value)}
/>
```

useMemo = optimiser un calcul / mémorise un calcul dépendant d'une valeur

```jsx
const total = useMemo(() => items.length, [items]);
```

```jsx
const memoValue = useMemo(() => {
  return resultat;
}, [dependencies]);
```
<!-- Le calcul n’est refait que si une valeur dans les dépendances change. -->

```jsx
const totalTasks = useMemo(() => tasks.length, [tasks]);
```

<!-- Ça ne se recalcule que quand tasks change, pas à chaque rendu. -->
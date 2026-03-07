import { useEffect, useState } from "react";
import Timer from "./components/Timer";

function App() {
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState('dyma');

  // Gestion des effets de bords
  useEffect(()=> { // fonction callback executé pour gérer l'effet de bord
    console.log('effet de bord');
    document.title = title;
  }, [title]) // executer la fonction callback uniquement si le titre change

  return (
    <>
      <h2>Changer le titre de la page</h2>
      <form action='' method="POST" onSubmit={(e) => e.preventDefault() }>
        <input type="text" onChange={(e) => setTitle(e.target.value)} />
        <button type="submit" hidden>Envoyer</button>
      </form>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      <Timer/>
    </>
  )
}

export default App

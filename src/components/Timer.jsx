import { useEffect, useState } from "react";

function Timer(){
    const [count, setCount] = useState(0);

    useEffect(()=>{
        // Mettre en place l'interval
       const id = setInterval(() => {
            setCount(c => c+1); // fonction de mise à jour
        }, 1000);

        // Nettoyer l'interval
        return () => {
            clearInterval(id)
        }
    }, [])
    
    return <p>{count}</p>
}

export default Timer;
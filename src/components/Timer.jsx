import { useEffect, useState } from "react";

function Timer(){
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(true)
    useEffect(()=>{
        if(!isRunning) {return};

        // Mettre en place l'interval
       const id = setInterval(() => {
            setCount(c => c+1); // fonction de mise à jour
        }, 1000);

  
        // Nettoyer l'interval
        return () => {
            clearInterval(id)
        }
    }, [isRunning])
          
    // Arrête le compteur
    const handleClick = () => {
            setIsRunning(false);
            // setCount(0)
    };

    return ( 
    <>
        <p style={{color: 'red'}}>{count}</p>
        <button onClick={handleClick } style={{color: 'green'}}>Stop timer</button>
    </>
    )
}

export default Timer;
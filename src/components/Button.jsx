import { useLayoutEffect, useRef, useState } from "react";

function Button(){
    const buttonRef = useRef(null);
    const [width, setWidth] = useState(0);

    useLayoutEffect(() => {
        const infos = buttonRef.current.getBoundingClientRect();
        console.log(infos);

        console.log(`bouton : ${buttonRef.current}`);
        buttonRef.current.focus();
        console.log('Effet de bord du bouton');
        setWidth(infos.width);
    }, []) // executer la fonction call-back une seule fois après le rendu initial pour éviter une boucle infinie
 
    return (
        <>
            <button ref={buttonRef}>Je suis un bouton</button>
            <p>{width}</p>
        </>
    )
}

export default Button;
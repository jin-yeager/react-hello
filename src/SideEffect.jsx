import {useEffect, useState} from 'react'


function SideEffect() {
    let [count, setCount] = useState(0)


  useEffect(() => {
    // This code runs after every render
    document.title = `Count is ${count}`;


  }, [count]); 

    const myclick = () => {
        setCount(count++)
    }

    return (
        <>
            SIDE EFFECT<br/>
            {count}
            <button onClick={myclick}>
                CLICK
            </button>

        </>
    )
}

export default SideEffect

import React, { useEffect, useState } from 'react'

function UseEffecthook() {
    // useEffect hook is used to manages the life cycle or side effects
    // syn: useEffect(function,[])
    // 
    const [num, setNum] = useState(2)
    const [state, seState] = useState(false)
    function factorial(){
        let fact =1
        for(let i=1;i<=num;i++){
            fact*=i
        }
        seState(fact)
    }

    useEffect(() => {
        console.log("executed....");
        // factorial()
        setTimeout(() => {
            setNum(num+1)
        }, 1000);
        
        
    },[num])
  return (
    <div>UseEffecthook
        
        <button onClick={() => setNum(num+1)}>click</button>
        <button onClick={() => seState(! state)}>chang</button>
    <h1>{num}</h1>
    <h2>{state.toString()}</h2>
    </div>
  )
}

export default UseEffecthook

// stop watch
// stone, paper ,scissor

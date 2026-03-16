import React, { useState } from 'react'

function UseStateHook() {
    // hooks: it is like a function to manage states and life cycles
    // useState hook: it is used to state managemnet
    // syn: const [state, setState] = useState(initialValue)
    // setState => to update the state value

    const [num, setNum] = useState(10)
    const [output, setOutput] = useState()
    const [text, setText] = useState()

    //  setNum(20) it leads to error

     console.log("rendering...");
     function oddEven(){
        if(num%2===0){
            setOutput("even no")
        }
        else{
            setOutput("odd no")
        }
     }

  return (
    <div>
        <input type='text' onChange={(e) => {setText(e.target.value)}} ></input>
        <input type='text' onChange={(e) => {setNum(e.target.value)}} ></input>

       <button onClick={() => setNum(num+1)}>click</button>
       <button onClick={() => oddEven()}>click</button>
        {num}--{output} ---{text}

    </div>
    
  )
}

export default UseStateHook


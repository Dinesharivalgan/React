import React, { useReducer, useState } from 'react'

function reducer(state,actions){
    console.log(actions);
    
switch(actions.type){
    case "INC":
        
        return {count:state.count +(actions.input)}
    case "DEC":
        return {count:state.count-1}
    default:
        return state.count
}
}

function UseReducerHook() {
    const [state,dispatch] = useReducer(reducer,{count:0})
    const [num, setNum] = useState(1)

  return (
    <div>UseReducerHook
        <input type='number' onChange={(e) => setNum(Number(e.target.value))}></input>

        <button onClick={() => dispatch({type:"INC",input:num})}>+</button>{state.count}
        <button onClick={() => dispatch({type:"DEC"})}>-</button>
    </div>
  )
}

export default UseReducerHook
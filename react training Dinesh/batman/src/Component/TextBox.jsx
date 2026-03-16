import React, { useState } from 'react'

const TextBox = () => {
    const[text,setText]=useState()
    // const clear=()=>{
    //     setText("")
    // }
  return (
    <div><h3>TextBox</h3>
    <input type='text' onChange={(tex)=>setText(tex.target.value)}></input>
    <button onClick={()=>{setText("")}}>clear</button>
    <h3 style={{textAlign:'center'}}>{text}</h3>

    </div>
  )
}

export default TextBox
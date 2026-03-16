import React, { useState } from 'react'

const CharCounter = () => {
    const[name,setName]=useState()
  return (
    <div><h3>CharCounter</h3>
    <input type='name' onChange={(ch)=>{setName(ch.target.value)}}></input>
    {name}

    </div>
  )
}

export default CharCounter
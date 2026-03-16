import React,{useState}from 'react'

const NameInput = () => {
const [text, setText] = useState()
  return (
    <div><h3>NameInput:</h3>
     <input type='text' onChange={(e)=>{setText(e.target.value)}}></input>
     {text}

    </div>
  )
}

export default NameInput
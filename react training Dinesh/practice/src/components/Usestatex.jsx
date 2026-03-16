import React, { useState } from 'react'

const Usestatex = () => {
  
    const [color,setColor]=useState('black')

    const [length,setlength]=useState(0)
    const [height,setHeight]=useState(0)

  return (
    <div style={{backgroundColor:color, color:'white', height:'500px'}}>
        
     <input placeholder='choose color'
     onChange={(e)=>setColor(e.target.value)}
     
     
     />

     <p>{color}</p>

     <input placeholder='height'
     onChange={(e)=>setHeight(e.target.value)}
     
     />

        <input placeholder='length'
     onChange={(e)=>setlength(e.target.value)}
     
     />


        <h1>{height*length} cm</h1>
        
        </div>
  )
}

export default Usestatex
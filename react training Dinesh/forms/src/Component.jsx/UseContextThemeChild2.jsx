import React, { useContext, useState } from 'react'
import { dataContext } from './UseContextTheme'

function UseContextThemeChild2() {
    const{theme,togleTheme}=useContext(dataContext)
  return (
    <div style={{
        backgroundColor:theme==="light"?"white":"black",color:theme==="light"? "black":"white",
        height:"100vh"
    }}>  <h3>current theme:{theme}</h3>
    <button onClick={()=>togleTheme()}>Theme Change</button>
    
        </div>
  )
}

export default UseContextThemeChild2
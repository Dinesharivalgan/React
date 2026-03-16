import React from 'react'
import { useLocation } from 'react-router-dom'

function UseLocationHook() {
    let loction = useLocation()
    console.log(loction);
    
  return (
    <div>UseLocationHook
        {loction.state.name}
        <p>{loction.state.course}</p>
    </div>
  )
}

export default UseLocationHook
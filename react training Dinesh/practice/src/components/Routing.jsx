import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Usestatex from './Usestatex'

function Routing() {
  const [data, setData] = useState({name:"dinesh",course:"front end"})
let nav = useNavigate()

function handleNavigate(){
nav("/location",{state:data})
}

  return (
    <div>Routing
        <Link to="/usestate">use state</Link>
        <Link to="/props">
        <button>props</button>
        </Link>
        <button onClick={handleNavigate}>default</button>
        <Link to="/location" state={data}>
        <button >go to location</button>
        </Link>

        <Link to="/params/2334">params</Link>
    </div>
  )
}

export default Routing
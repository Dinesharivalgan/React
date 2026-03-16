import React, { Children, useState } from 'react'
import PropsChildComp from './PropsChildComp'

function PropsComponnet() {
    // props(properties) => data passed from parent component to child componnet
const [state, setState] = useState("javascript")
const [user, setUser] = useState("Dinesh")

let obj ={
    lang:state,
    name:user
}
  return (
    <div>PropsComponnet
        {user}
        {/* <PropsChildComp course={state} name={user} setUser={setUser} /> */}
        <PropsChildComp obj={obj} />

    </div>
  )
}

export default PropsComponnet
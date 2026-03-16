import React, { useContext, useState } from 'react'
import { dataContext } from './UseContextHook'

function UseContextChild1() {

    // const details = useContext(dataContext)
    // console.log(details);

    const { user, mail, setUser } = useContext(dataContext)

    return (
        <div>UseContextChild1
            <h1>{user}</h1>
            <h2>{mail}</h2>
            <button onClick={() => setUser("Ramesh")}>change user</button>
         
        </div>
    )
}

export default UseContextChild1
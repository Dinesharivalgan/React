import React, { createContext, useState } from 'react'
import UseContextChild from './UseContextChild'

 export const dataContext = createContext()

function UseContextHook() {

    const [user, setUser] = useState("dinesh")
    const [mail, setMail] = useState("dinesh@gmail.com")


  return (
    <dataContext.Provider value={{user,mail,setUser,setMail}}>
    <div>UseContextHook</div>
    <h1>{user}</h1>
        <h2>{mail}</h2>
<UseContextChild></UseContextChild>
    </dataContext.Provider>
  )
}

export default UseContextHook

// theme changing

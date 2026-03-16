import React, { useState } from 'react'
import WelcomeChild from './WelcomeChild'

const Welcome = () => {
    const[name,setName]=useState("\"{Username}!\"")
    const[welcome,setWelcome]=useState("Hello,")
  return (
    <div>
        <h1>::Welcome::</h1>
         
        <h3>
        <WelcomeChild person={name} greetings={welcome}/>
        </h3>
        </div>
  )
}

export default Welcome
import React, { useState } from 'react'
import DisplayNameChild from './DisplayNameChild'
import { Card } from 'react-bootstrap'

const DisplayNameProps = () => {
    const [name,setName]=useState("Human")
    const[age,setAge]=useState("26")
    
  return (
    <div>
        <h1>Display Name in Card</h1>
        <Card style={{width:"550px",height:"150px",fontSize:"50px",textAlign:"center",color:"blue",}}>
           
   <DisplayNameChild clint={name} age={age} setName={setName} setAge={setAge}/>
        </Card>
 
    
    </div>
  )
}

export default DisplayNameProps
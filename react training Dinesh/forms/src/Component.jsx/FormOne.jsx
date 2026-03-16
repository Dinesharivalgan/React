import React, { useState } from 'react'




function FormOne() {
  const[data,setDate]=useState({
    name:"Dinesh",
    email:"dinesh@gmail.com",
    message:"don't take leave"
  })


function handleChange(e){
setDate({...data,[e.target.name]:e.target.value})
}

function handleSubmit(e){
e.preventDefault()
console.log(data);


}

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Name </label>
        <input type='text' name='name' value={data.name}   onChange={handleChange} ></input><br></br><br></br>
        <label>Email </label>
        <input type='email'  name='email' value={data.email} onChange={handleChange} ></input><br></br><br></br>
        <label>Message </label>
        <input type='text' name='message' value={data.message} onChange={handleChange} ></input><br></br><br></br>
        <button>Submit</button>
      </form>

    </div>
  )
}

export default FormOne
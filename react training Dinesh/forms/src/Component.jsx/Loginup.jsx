import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Loginup() {

  const [name, setName] = useState({
    name: "",
    pwd: ""
  })

  let nav = useNavigate()

  function handlechange(e) {
    setName({ ...name, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
axios.post("http://92.205.109.210:8070/api/login", name)
  .then(res => {
    if(res.data.success){
      nav("/products");
    } else {
      alert("Invalid login");
    }
  })
  .catch(err => {
    console.error(err);
    alert("Server error. Try again later.");
  });
  }


  return (
    <div>
      <h4>Loginup</h4>
      <form onSubmit={handleSubmit}>
        <input type='text' name='name' value={name.name} onChange={handlechange}
        /> <br></br><br></br>

        <input type='password' name='pwd' value={name.pwd} onChange={handlechange}
        /><br></br><br></br>

        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

export default Loginup







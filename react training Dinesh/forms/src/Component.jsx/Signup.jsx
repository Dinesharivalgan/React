import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Signup() {

const [data,setData]=useState({
name:"",
pwd:"",
gender:"",
mail:""
})

const nav = useNavigate()

function handleChange(e){
setData({...data,[e.target.name]:e.target.value})
}

function handleSubmit(e){
e.preventDefault()

axios.post("http://92.205.109.210:8070/api/signup",data)
.then(res=>{
console.log(res.data)
nav("/login")
})
.catch(err=>{
console.log(err)
alert("signup failed")
})
}

return (
<div>
<h3>Signup</h3>

<form onSubmit={handleSubmit}>

<input type="text" name="name" placeholder="Name"
value={data.name} onChange={handleChange}/>

<br/><br/>

<input type="password" name="pwd" placeholder="Password"
value={data.pwd} onChange={handleChange}/>

<br/><br/>

<label>Male</label>
<input type="radio" name="gender" value="male"
checked={data.gender==="male"} onChange={handleChange}/>

<label>Female</label>
<input type="radio" name="gender" value="female"
checked={data.gender==="female"} onChange={handleChange}/>

<br/><br/>

<input type="email" name="mail" placeholder="Email"
value={data.mail} onChange={handleChange}/>

<br/><br/>

<button type="submit">Signup</button>

</form>

</div>
)
}

export default Signup
import React, { useState } from 'react'

function LoginForm() {
    const [data, setData] = useState({
        email: "",
        password: ""
    })
    const [message, setMessage] = useState()
    function handlechange(e) {

        setData({ ...data, [e.target.name]: e.target.value })


    }
    function handleSubmit(e) {
        e.preventDefault()
        console.log(data);
        if (data.email === "admin@gmail.com" && data.password === "1234") {
            setMessage("LoginSuccefully")
        }
        else {
            setMessage("Invalid Credentials");

        }


    }
    return (
        <div>
            <h3>LoginForm</h3>
            <form onSubmit={handleSubmit}>
                <input type='text' name='email' placeholder='Enter Your Email' onChange={handlechange}></input>
                <input type='number' name='password' placeholder='Password' onChange={handlechange}></input>
                <button>Login</button>
            </form>
            <h3>{message}</h3>


        </div>
    )
}

export default LoginForm
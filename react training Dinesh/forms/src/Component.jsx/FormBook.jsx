import axios from 'axios';
import React, { useState } from 'react'

function FormBook() {
    const [data, setDate] = useState({
        title: "",
        author: "",
        genre: " "
    })
    function handlechange(e) {
        setDate({ ...data, [e.target.name]: e.target.value })
    }
    function handleSubmit(e) {
        e.preventDefault()
        console.log(data);
        axios.post("http://92.205.109.210:8051/library/create", data)
            .then(res => {
                console.log(res.data);
                alert(res.data.message)

            })

    }

    return (
        <div>
            <h3>FormBook</h3>
            <form onSubmit={handleSubmit}>
                <label>Title:</label>
                <input type='text' name='title' value={data.title} onChange={handlechange}></input><br></br>
                <label>Author:</label>
                <input type='text' name='author' value={data.author} onChange={handlechange}></input><br></br>
                <label>Genre</label>
                <input type='text' name='genre' value={data.genre} onChange={handlechange}></input>
                <button>Submit</button>

            </form>

        </div>
    )
}

export default FormBook
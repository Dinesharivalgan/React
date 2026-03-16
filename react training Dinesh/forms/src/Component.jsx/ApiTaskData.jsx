import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function ApiTaskData() {
    const [book, setBook] = useState([])
    const [data, setData] = useState({
        title: "",
        author: "",
        genre: ""
    })
    const[update,setUpdate]=useState()

    function handlechange(e) {
        setData({ ...data, [e.target.name]: e.target.value })
    }
    function handleSubmit(e) {
        e.preventDefault()
        console.log(data);
        if(update){
            axios.post(`http://92.205.109.210:8051/library/update/${update}`,data)
            .then(res=>{
                console.log(res.data);
                alert(res.data.message)
                handleBooks()
                setUpdate("")
                 setData({
                    title: "",
                    author: "",
                    genre: ""
                })
                
            })
        }
        else{
        axios.post("http://92.205.109.210:8051/library/create", data)
            .then(res => {
                console.log(res.data);
                alert(res.data.message)
                handleBooks()
                setData({
                    title: "",
                    author: "",
                    genre: ""
                })
            })
            .catch(err=>{
                console.log(err);
                
            })
        }
    }
    function handleBooks() {
        axios.get("http://92.205.109.210:8051/library/getall")
            .then(res => {
                console.log(res.data);
                setBook(res.data.data)

            })
            .catch(err => {
                console.log(err);

            })

    }
    useEffect(() => {
        handleBooks()
    }, [])
    const col = [
        {
            name: "BookId",
            selector: row => row.bookId
        },
        {
            name: "Title",
            selector: row => row.title
        }, {
            name: "Author",
            selector: row => row.author
        },
        {
            name: "Genre",
            selector: row => row.genre
        },
        {
            name: "Availability Status",
            selector: row => row.availabilityStatus
        },
        {
            name: "Delete",
            selector: row => <button onClick={() => handleDelete(row.bookId)}>Delete</button>
        },
        {
            name:"update",
            selector:row=><button onClick={()=>handleUpdate(row)}>update</button>
        }

    ]
    function handleUpdate(rowdata) {
        console.log(rowdata);
        setData({
            ...rowdata
        })
        setUpdate(rowdata.bookId)
        
    }
 

    function handleDelete(id){
        console.log(id);
        axios.post(`http://92.205.109.210:8051/library/delete/${id}`)
        .then(res => {
            console.log(res.data);
            alert(res.data.message)
            handleBooks()
            
        })

    }
    return (
        <div>
            <h2>ApiTaskData</h2>
            <DataTable
                columns={col}
                data={book}
                pagination 
                />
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

export default ApiTaskData
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function UseEffectAPI() {
    const [todos, setTodos] = useState([])


    function handleTodos(){
        axios.get("https://jsonplaceholder.typicode.com/todos")
        .then(res => {
            console.log(res);
            setTodos(res.data)
            
        })
        .catch(err => {
            console.log(err);
            
        })
    }


    useEffect(handleTodos,[])

    const col=[
        {
            name:"id",
            selector: row => row.id,
            sortable:true
        },
        {
            name:"Title",
            selector: row => row.title,
            sortable:true
        }
    ]

  return (
    <div>UseEffectAPI
        {/* {todos && todos.map(i => (
            <li>{i.id}------{i.title}</li>
        ))} */}

        <DataTable 
        columns={col}
        data={todos}

        pagination
        paginationPerPage={15}
        paginationRowsPerPageOptions={[7,14,21,28]}
        highlightOnHover
        selectableRows
        selectableRowsHighlight
        
        />
    </div>
  )
}

export default UseEffectAPI
//npm i react-data-table-component
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useNavigate } from 'react-router'

function StudentRec() {
    const [record, setRecord] = useState([])
    const [data, setData] = useState({
        name: "",
        rollno: "",
        year: "",
        department: "",
        gender: ""
    })

    const [editId, setEditId] = useState()
    
    let nav = useNavigate()

    function handlechange(e) {
        setData({ ...data, [e.target.name]: e.target.value })
    }
    function handleSubmit(e) {
        e.preventDefault()
        console.log(data);

        if (editId) {
            axios.post(`http://92.205.109.210:8051/api/update/${editId}`, data)
                .then(res => {
                    console.log(res.data);
                    alert(res.data.message)
                    handleRecord()
                    setEditId("")
                    setData({
                        name: "",
                        rollno: "",
                        year: "",
                        department: "",
                        gender: ""
                    })


                })
        }
        else {
            axios.post("http://92.205.109.210:8051/api/create", data)
                .then(res => {
                    console.log(res.data);
                    alert(res.data.message)
                    handleRecord()
                    setData({
                        name: "",
                        rollno: "",
                        year: "",
                        department: "",
                        gender: ""
                    })

                }).catch(err => {
                    console.log(err);

                })
        }


    }
    function handleRecord() {
        axios.get("http://92.205.109.210:8051/api/getall")
            .then(res => {
                console.log(res.data);
                setRecord(res.data.data)

            })
            .catch(err => {
                console.log(err);

            })


    }
    useEffect(() => {
        handleRecord()
    }, [])
    const col = [
        {
            name: "ID",
            selector: row => row.studentId

        },
        {
            name: "Roll NO",
            selector: row => row.rollno
        },
        {
            name: "Name",
            selector: row => row.name
        }, {
            name: "Year",
            selector: row => row.year
        },
        {
            name: "Department",
            selector: row => row.department
        },
        {
            name: "Gender",
            selector: row => row.gender
        },

        {
            name: "delete",
            selector: row => <button onClick={() => handleDelete(row.studentId)}>Delete</button>
        },
        {
            name: "update",
            selector: row => <button onClick={() => handleUpdate(row)}>update</button>
        },
        {
            name: "add",
            selector: row => <button onClick={() => handleAdd(row.studentId)}>add</button>
        }

    ]

    function handleUpdate(rowdata) {
        console.log(rowdata);
        setData({
            ...rowdata
        })
        setEditId(rowdata.studentId)
    }
    function handleAdd(id) {
        nav(`/marks/${id}`)
    }


    function handleDelete(studentId) {
        console.log(studentId);
        axios.post(`http://92.205.109.210:8051/api/delete/${studentId}`)
            .then(res => {
                console.log(res.data);
                alert(res.data.message)
                handleRecord()
            })
    }
    return (
        <div >
            <h3>StudentRec</h3>
            <DataTable
                columns={col}
                data={record}
                pagination

            />
            <form onSubmit={handleSubmit}>
                <label>Roll No:</label>
                <input type='number' name='rollno' value={data.rollno} onChange={handlechange}></input><br></br><br></br>
                <label>Name:</label>
                <input type='text' name='name' value={data.name} onChange={handlechange}></input><br></br><br></br>
                <label>Year:</label>
                <input type='number' name='year' value={data.year} onChange={handlechange}></input><br></br><br></br>
                <label>Department:</label>
                <input type='text' name='department' value={data.department} onChange={handlechange}></input><br></br><br></br>
                <label>Gender:</label>
                <label>Male</label>
                <input type='radio' name='gender' value='male' checked={data.gender === "male"} onChange={handlechange}></input>
                <label>Feamle</label>
                <input type='radio' name='gender' value='female' checked={data.gender === "female"} onChange={handlechange}></input><br></br><br></br>
                <button type='submit'>submit</button>
            </form>


        </div>
    )
}

export default StudentRec

// thajunnisha@gtcollege.in
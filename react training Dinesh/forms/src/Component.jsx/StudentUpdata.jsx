import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'

function StudentUpdata() {

    const [student, setStudent] = useState([])
    const [record, setRecord] = useState({
        name: "",
        rollno: "",
        year: "",
        department: "",
        gender: ""
    })

    function handlechange(e) {
        setRecord({ ...record, [e.target.name]: e.target.value })
    }

    function handlesubmit(e) {
        e.preventDefault()

        axios.post("http://92.205.109.210:8051/api/update/1", record)
            .then(res => {
                alert(res.data.message)
                handleRecord()
                setRecord({
                    name: "",
                    rollno: "",
                    year: "",
                    department: "",
                    gender: ""
                })
            })
            .catch(err => {
                console.log(err)
            })
    }

    function handleRecord() {
        axios.get("http://92.205.109.210:8051/api/getbyid/1")
            .then(res => {
                setRecord(res.data)
                setStudent([res.data])   
            })
            .catch(err => {
                console.log(err)
            })
    }

    useEffect(() => {
        handleRecord()
    }, [])

    const col = [
        { name: "Name", 
        selector: row => row.name },
        { name: "Roll No", 
            selector: row => row.rollno },
        { name: "Year", 
            selector: row => row.year },
        { name: "Department",
             selector: row => row.department },
        { name: "Gender",
             selector: row => row.gender }
    ]

    return (
        <div>
            <h2>Student Update</h2>

            <DataTable
                columns={col}
                data={student}
                pagination
            />

            <form onSubmit={handlesubmit}>
                <label>Roll No:</label>
                <input type='number' name='rollno' value={record.rollno} onChange={handlechange} /><br /><br />

                <label>Name:</label>
                <input type='text' name='name' value={record.name} onChange={handlechange} /><br /><br />

                <label>Year:</label>
                <input type='number' name='year' value={record.year} onChange={handlechange} /><br /><br />

                <label>Department:</label>
                <input type='text' name='department' value={record.department} onChange={handlechange} /><br /><br />

                <label>Gender:</label>
                <label>Male</label>
                <input
                    type='radio'
                    name='gender'
                    value='male'
                    checked={record.gender === "male"}
                    onChange={handlechange}
                />
                <label>Female</label>
                <input
                    type='radio'
                    name='gender'
                    value='female'
                    checked={record.gender === "female"}
                    onChange={handlechange}
                />
                <br /><br />

                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default StudentUpdata
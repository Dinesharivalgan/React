import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useParams } from 'react-router-dom'


function StudentMarkdAdd() {
    const [mark, setMarks] = useState({
        subject1: "",
        subject2: "",
        subject3: ""
    })
    const [data, setData] = useState([])
    const { id } = useParams()
    console.log(id);
    const [edit, setEdit] = useState("")



    function handlechange(e) {
        setMarks({ ...mark, [e.target.name]: e.target.value })
    }
    function handleSubmit(e) {
        e.preventDefault()
        let data = {
            studentId: id,
            ...mark
        }
        if (edit) {
            axios.post(`http://92.205.109.210:8051/api/updatemark/${edit}`, data)
                .then(res => {
                    console.log(res.data);
                    alert(res.data.message)
                    handleMark()
                    setEdit("")
                    setMarks({
                        subject1: "",
                        subject2: "",
                        subject3: ""
                    })

                })
        }
        else {
            axios.post("http://92.205.109.210:8051/api/addmark", data)
                .then(res => {
                    console.log(res.data);
                    alert(res.data.message)
                    handleMark()
                    setMarks({
                        subject1: "",
                        subject2: "",
                        subject3: ""
                    })

                })
        }

    }

    function handleMark() {
        axios.get("http://92.205.109.210:8051/api/getallmark")
            .then(res => {
                console.log(res.data);
                setData(res.data.data)
                // alert(res.data.message)

            })
            .catch(err => {
                console.log(err);

            })
    }
    useEffect(() => {
        console.log(id);
        handleMark()

    }, [id])
    const col = [
        {
            name: "studentID",
            selector: row => row.studentId
        },
        {
            name: "subject 1",
            selector: row => row.subject1
        },
        {
            name: "subject 2",
            selector: row => row.subject2
        },
        {
            name: "subject 3",
            selector: row => row.subject3
        },
        {
            name: "update",
            selector: row => <button onClick={() => handleUpdate(row)}>update</button>
        },
        {
            name: "dalete",
            selector: row => <button onClick={() => handleDelete(row.studentId)}>Delete</button>
        }


    ]
    function handleDelete(id) {
        console.log(id);
        axios.post(`http://92.205.109.210:8051/api/removemark/${id}`)
            .then(res => {
                console.log(res.data);
                alert(res.data.message)
                handleMark()
            })
    }
    function handleUpdate(rowdata) {
        console.log(rowdata);
        setMarks({
            // subject1: rowdata.subject1,
            // subject2: rowdata.subject2,
            // subject3: rowdata.subject3,
            ...rowdata
        })
        setEdit(rowdata._id)

    }

    return (
        <div>
            StudentMarkdAdd
            <DataTable
                columns={col}
                data={data}
                pagination />
            <form onSubmit={handleSubmit}>

                <label>Subject:1</label>
                <input type='number' name='subject1' value={mark.subject1} onChange={handlechange}></input><br></br><br></br>
                <label>Subject:2</label>
                <input type='number' name='subject2' value={mark.subject2} onChange={handlechange}></input><br></br><br></br>
                <label>Subject:3</label>
                <input type='number' name='subject3' value={mark.subject3} onChange={handlechange}></input><br></br><br></br>
                <button type='submit'>submit</button>
            </form>
        </div>
    )
}

export default StudentMarkdAdd
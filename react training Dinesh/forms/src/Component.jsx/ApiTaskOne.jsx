import axios from 'axios'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';

function ApiTaskOne() {
    const [datas, setDatas] = useState([])

    function handleData() {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => {
                console.log(res);
                setDatas(res.data)

            })
            .catch(err => {
                console.log(err);

            })
    }
    useEffect(handleData, [])
    const col = [
        {
            name: "id",
            selector: row => row.id,

        },
        {
            name: "username",
            selector: row => row.username
        },
        {
            name: "name",
            selector: row => row.name
        },
        {
            name: "phone",
            selector: row => row.name
        },
        {
            name: "email",
            selector: row => row.email
        },


    ]
    return (
        <div>

            <h2>ApiTaskOne</h2>

            <DataTable
                columns={col}
                data={datas}
                pagination />


        </div>
    )
}

export default ApiTaskOne
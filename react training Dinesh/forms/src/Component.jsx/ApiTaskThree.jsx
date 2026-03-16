import React, { useEffect, useState } from 'react'
import './ApiTaskThree.css';
import axios from 'axios';


function ApiTaskThree() {
    const [book, setBook] = useState()

    function handleBook() {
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
        handleBook()
    }, [])

    return (
        <div>
            <h1>ApiTaskThree</h1>
            <div className='mature'>
                {book&&book.map(i => (
                    <div className='sec' key={i.bookId}>
                        <div className='lett'><p className='bookNum'>{i.bookId}</p></div>
                        <h5 className='title'>title:{i.title}</h5>
                        <h5>Genure:{i.genre}</h5>
                        <h5>ID:{i._id}</h5>
                        <h5 className='author'>Author:{i.author}</h5>
                        <h5>{i.__v}</h5>
                        <h5 className='avail'>Availablity:{i.availabilityStatus}</h5>
                        <hr></hr>
                        
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ApiTaskThree
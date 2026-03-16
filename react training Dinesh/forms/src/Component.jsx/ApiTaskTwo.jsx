import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './ApiTaskTwo.css';
import { signOut } from 'firebase/auth';
import { auth } from './firebase/firebaseConfig';
import { useNavigate } from 'react-router';


function ApiTaskTwo() {
    const [product, setProduct] = useState([])
    const [user, setUser] = useState("")

    let nav = useNavigate()

    function handleProduct() {
        axios.get("https://api.escuelajs.co/api/v1/products")
            .then(res => {
                console.log(res);
                setProduct(res.data)

            })
            .catch(err => {
                console.log(err);

            })
    }
    useEffect(handleProduct, [])


 useEffect(() => {

    setUser(JSON.parse(localStorage.getItem("user")))
 })   

 function handleSignout(){
    signOut(auth)
    .then(res => {
        console.log(res);
        alert("signout")
        // localStorage.removeItem("usernmae")
        localStorage.clear()
        nav("/google")
        
    })
 }

    return (
        <div>
            <h2>ApiTaskTwo</h2>
            <h3>{localStorage.getItem("username")}</h3>
            <h4>{user && user.displayName}</h4>
            <button onClick={() => handleSignout()}>signout</button>
            <div className='main'>
                {product.map(i => (

                    <div className='second' key={i.id}>
                  <img className='t-shirt' src={i.images?.[0] || "default-image.jpg"} alt={i.title} />

                        <div className='let'>
                            <p>₹{i.price}</p>
                            <h4>{i.title}</h4>
                        </div>

                    </div>
                ))}
            </div>


        </div>
    )
}

export default ApiTaskTwo



// {
//     product && product.map(i => (

//         <>
//             <div className='second' key={i.id}>
//                 <img className='t-shirt' src={i.images[0]}></img>
//                 <div className='let'><p>₹{i.price}</p>
//                     <h4>{i.title}</h4>

//                 </div>

//             </div>

//         </>
//     ))
// }
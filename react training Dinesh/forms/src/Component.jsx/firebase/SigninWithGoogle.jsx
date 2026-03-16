import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, provider } from './firebaseConfig'
import { useNavigate } from 'react-router'

function SigninWithGoogle() {

    let nav = useNavigate()
    function handleGoogle(){
        signInWithPopup(auth,provider)
        .then(res => {
            console.log(res.user);
            // localStorage.setItem("username",res.user.displayName)
            // localStorage.setItem("mail",res.user.email)
            localStorage.setItem("user",JSON.stringify(res.user))

            nav("/products")
            
        })
        .catch(err => {
            console.log(err);
            
        })
    }
  return (
    <div>SigninWithGoogle
        <button onClick={handleGoogle}>Signin With Google</button>
    </div>
  )
}

export default SigninWithGoogle
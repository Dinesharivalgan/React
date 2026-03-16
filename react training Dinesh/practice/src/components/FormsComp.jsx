import React, { useState } from 'react'

function FormsComp() {

    const [data, setData] = useState()

    function handleChange(e){
        console.log(e);
        
        if(e.target.name === "isAgree"){
            setData({...data, [e.target.name]:e.target.checked})
        }
        else{
        setData({...data, [e.target.name]:e.target.value})
        }
    }

    function handleSubmit(e){
        e.preventDefault()
        // dialog boxes or pop up boxes: alert, confirm, prompt
        let con = window.confirm("do you want to submit")
        console.log(con);
        
        if(con){

        

        if(data.isAgree){ 
            
        console.log(data);
        alert("form submitted successfully")
        }
        else{
            alert("you must agree the terms ")
        }
    }
        else{
            let reason = prompt("enter the reason to cancel")
            console.log(reason);
            
            alert("cancelled")
        }
        
    }

  return (
    <div>FormsComp
        <form onSubmit={handleSubmit}>
            <input type='text' name='username' onChange={handleChange} ></input>
            <input type='text' name='mail' onChange={handleChange}></input>
            <label>choose any one</label>
            <select name='language' onChange={handleChange}>
                <option value="R">React</option>
                <option>Angular</option>
                <option>django</option>
            </select>

            <input type='radio' onChange={handleChange} name='gender' value="male"></input>
            <label>male</label>
            <input type='radio' onChange={handleChange} name='gender' value="female"></input>
            <label>female</label>
            <input type='checkbox' onChange={handleChange} name='isAgree' ></input>
            <label>agree the terms and condition</label>
            <button>submit</button>
        </form>
    </div>
  )
}

export default FormsComp
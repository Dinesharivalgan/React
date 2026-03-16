import React, { useState } from 'react'

function Multiple() {
  const [data, setData] = useState({
    skills: []
  })
  function handlechange(e) {
    if(e.target.checked){
      let x = [...data.skills, e.target.value]
      setData({...data,[e.target.name]:x})
    }
    else{
      let x = data.skills.filter(i => i!==e.target.value)
       setData({...data,[e.target.name]:x})
    }

  }
  function handleSubmit(e) {
    e.preventDefault()
    console.log(data);
    
    

  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h3>Multiple</h3>

        <input type='text' name='Batman' onChange={handlechange}></input>
        <input type='checkbox' onChange={handlechange} name='skills' value="React" ></input>
        <label>React</label>

        <input type='checkbox' onChange={handlechange} name='skills' value="Python" ></input>
        <label>Python</label>

        <input type='checkbox' onChange={handlechange} name='skills' value="Django"></input>
        <label>Django</label>
        <input type='checkbox' onChange={handlechange} name='skills' value="Node"></input>
        <label>Node</label>
        <button>Submit</button>
   
      </form>
      
    </div>
  )
}

export default Multiple
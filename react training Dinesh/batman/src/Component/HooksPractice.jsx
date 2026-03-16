import React,{useState} from 'react'
import './HooksPractice.css'




const HooksPractice = () => {
  
  const[num,setNum]=useState(0)

  return (
    
    <div>
      <div><h1>Counter App</h1></div>
      <div className='num'>
  <h3>count Num:{num}</h3>
  <button onClick={()=>setNum(num+1)}>Increment</button>
  <button onClick={()=>setNum(num-1)}>Degrement</button>
  {/* {num} */}</div>



    </div>
  )
}

export default HooksPractice
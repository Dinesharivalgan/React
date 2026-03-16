import React, { useEffect, useState } from 'react'

function StopWatch() {
    const[time,setTime]=useState(0)
    const[isRunning,setIsRunning]=useState(false)
   
   
    // function current(){
    // const now=new Date
     
    //   console.log(now.getHours(), now.getMinutes(), now.getSeconds());
    // }

  useEffect(() => {
    let interval

    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1)
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRunning])


    
    // useEffect(()=>{
    //     setTimeout(()=>{
    //         setTime(time+1)
    //     },1000)
    // },[time])
    // current()

  return (
    <div>
        <h3>StopWatch</h3>
        <button onClick={()=>setTime(0)}>Reset</button>
        <button onClick={()=>setIsRunning(true)}>start</button>
        <button onClick={()=>setIsRunning(false)}>Stop</button>
        <h4>{time}</h4>
       
    </div>
  )
}

export default StopWatch
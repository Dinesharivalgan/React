import React, { useEffect, useState } from 'react'

function StonePaper() {
  const [PlayerChoice, setPlayerChoice] = useState(null)
  const [comPChoice, setCompChoice] = useState()
  const [res, setRes] = useState()
  const choice = ["stone", "paper", "seasor"]
  function random() {
    const randomNum = Math.floor(Math.random() * 3)
    setCompChoice(choice[randomNum])

  }

  function handleChange(e){
    setPlayerChoice(e.target.value)
    random()

  }

  function result(){
    console.log(PlayerChoice,comPChoice);
    
    if(PlayerChoice==="stone" && comPChoice==="seasor" || PlayerChoice==="seasor" && comPChoice==="paper" ||PlayerChoice==="paper"&&comPChoice==="stone"){
      setRes("player Wins")

    }
    else if(PlayerChoice==="stone"&&comPChoice==="stone"|| PlayerChoice==="seasor"&&comPChoice==="seasor"||PlayerChoice==="paper"&& comPChoice==="paper"){
      setRes("Draw The Match")
    }
    else{
      setRes("Computer Wins")
    }

  }

  useEffect(() => {
    result()
  },[PlayerChoice])




  return (
    <div>
      <h3>StonePaper</h3>
     <select onChange={handleChange}>
      {choice.map(i => (
        <option>{i}</option>
      ))}
     </select>
      {PlayerChoice  && comPChoice && res &&
        <>
        <h3>Player:{PlayerChoice}</h3>
        <h3>computer:{comPChoice}</h3>
        <h2 style={{color:"red"}}>{res}</h2>
        </>
      }



    </div>
  )
}

export default StonePaper
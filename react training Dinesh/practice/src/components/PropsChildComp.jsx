import React from 'react'

// function PropsChildComp(props) {
// function PropsChildComp({course, name, setUser}) {

function PropsChildComp({obj}) {

    // console.log(props);
    
  return (
    <div>PropsChildComp
{/* {props.course} */}
{/* <p>{props.name}</p> */}
{/* <button onClick={() => setUser("guest")}>click</button> */}
{/* <p>{name}</p> */}

{/* {course}
 */}
 {obj.name}--{obj.lang}



    </div>
  )
}

export default PropsChildComp
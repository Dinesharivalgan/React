import React from 'react'

// function DisplayNameChild (props) {
function DisplayNameChild ({clint,age}) {
  return (
    <div>
{/* 
<p>{props.clint}</p>
<p>{props.age}</p>
{props.style} */}

<p>{clint}</p>
<p>{age}</p>


    </div>
)
}

export default DisplayNameChild
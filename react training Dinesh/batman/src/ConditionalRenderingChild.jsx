import React from 'react'

const ConditionalRenderingChild = ({age}) => {
    return (
     <div>
    {age >= 18 ? "Eligible to vote" : "Not Eligible"}
     </div>
    )
}

export default ConditionalRenderingChild
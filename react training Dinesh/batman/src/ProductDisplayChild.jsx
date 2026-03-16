import React from 'react'

function ProductDisplayChild({product,value,setPrice}) {
    // function ProductisplayChild(props) {
    return (
        <div>
            
            <p>{product}</p>
            <p>{value}</p>
            
            <button onClick={() => setPrice("₹299RS")}>click</button>
        </div>
    )
}

export default ProductDisplayChild
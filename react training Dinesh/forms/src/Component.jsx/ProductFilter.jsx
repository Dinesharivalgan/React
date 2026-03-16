import React from 'react'



function ProductFilter({ item }) {
    return (
        <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <h4>ProductFilter</h4>
            <h3>{item.name}</h3>
            <p>Category: {item.category}</p>
            <p>Price: ₹{item.price}</p>
        </div>


    )
}

export default ProductFilter
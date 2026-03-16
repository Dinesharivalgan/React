import React, { useState } from 'react'
import ProductDisplayChild from './ProductDisplayChild'

const ProductDisplay = () => {

    const [name, setName] = useState("Earpuds")
    const [price, setPrice] = useState("₹2999Rs")

    return (
        <div>
            <h1>ProductDisplay</h1>

            <h3>
                <ProductDisplayChild product={name} value={price} setPrice={setPrice} />
            </h3>
        </div>
    )
}

export default ProductDisplay
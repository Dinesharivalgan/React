import React from 'react'
import { useState } from 'react'
import ProductFilter from './ProductFilter'



const Products = [
    {    
        category: "fruits",
        name: "apple",
        price: 260
    },
    {
        category: "vegtables",
        name: "DrumStick",
        price: 50
    },
    {
        category: "grocery",
        name: "oil",
        price: 170
    }

]
function ProductFilterParent() { 

    const [category, setCategory] = useState("All")
    const filteredProducts =
        category === "All" ? Products : Products.filter((item) => item.category === category)
    return (
        <div>

            <h3>ProductFilterParent</h3>
            <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option value='All' >All</option>
                <option value='fruits' >fruits</option>
                <option value='vegtables'>vegtables</option>
                <option value='grocery' >grocery</option>
            </select>
            {filteredProducts.map((item=>(
                <ProductFilter  key={item.name}item={item}/> 


            )))}


          

        </div>
    )
}

export default ProductFilterParent
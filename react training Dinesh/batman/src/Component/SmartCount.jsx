import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)

    const SmartCount = () => {
        if (count >= 0 && count <= 5) {
            return "Low"
        }
        else if (count >= 6 && count <= 15) {
            return "Medium"
        }
        else {
            return "High"
        }

    }
    return (
        <div>
            <h2>SmartCount</h2>
            <h3>count:{count}</h3>
            <h3>status:{SmartCount()}</h3>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)} displayed={count === 0}>-</button>
            <button onClick={() => setCount(0)}>reset</button>

        </div>
    )
}

export default Counter
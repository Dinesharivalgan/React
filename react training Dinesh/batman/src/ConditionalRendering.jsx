 import React, { useState } from 'react'
import ConditionalRenderingChild from './ConditionalRenderingChild'

const ConditionalRendering = () => {
    const [age, setAge] = useState(" ")
    return (
        <div>

            {/* INPUT TAG USE TO AGE ELIGLIBBLE IN CHECK BOX  */}

            {/* <h3>
                <input type='number' placeholder='Enter Your Age' value={age} onChange={(e) => setAge(e.target.value)}></input>
                <p>
                    {age === "" ? "plaease enter your age" : age >= 18 ? "eligible to vote" : "not eligible"}
                </p>
            </h3> */}

            <h2>
                <ConditionalRenderingChild age={25} />
            </h2>



        </div>
    )
}

export default ConditionalRendering
import React, { useState } from 'react'



const LightDark = () => {
    const [IsDark, setIsDark] = useState(true)


    return (
        <div>
            <h3>Toggle Light/Dark</h3>
            <button onClick={() => setIsDark(!IsDark)}>Click</button>
            {
                IsDark ?

                    <div style={{ height: "100vh", backgroundColor: "black" }}></div> :
                    <div style={{ height: "100vh", backgroundColor:"white" }}></div>
            }

        </div>
    )
}

export default LightDark
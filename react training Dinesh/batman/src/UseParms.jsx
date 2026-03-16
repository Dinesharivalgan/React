import React from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

function UseParams() {
    let { id } = useParams()

    let { productID, category } = useParams()


    const { step } = useParams()
    const [form1, setForm] = useState("dinesh")
    const [form2, setForm2] = useState("tirupathur")
    const [form3, setForm3] = useState("thankyou")

    return (
        <div>
            <div>
                <h2>User ID:{id}</h2>
            </div>
            <div>
                <h2>productID:{productID}</h2>
                <h2>category{category}</h2>
            </div>


            {/* form 1,2,3 path control method used to strict mode conditon and && operator */}
            <div>
                {step === "1" && <h2>personal Info:{form1}</h2>}
                {step === "2" && <h2>Address Info:{form2}</h2>}
                {step === "3" && <h2>Summary:{form3}</h2>}
            </div>
        </div>
    )
} <div>
</div>

export default UseParams
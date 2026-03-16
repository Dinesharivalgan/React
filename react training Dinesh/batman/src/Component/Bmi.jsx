import React, { useState } from 'react'
const BmiCalc = () => {
    const [height, setHeight] = useState()
    const [weight, setWeight] = useState()
    const [bmi, setBmi] = useState()

    const CalculateBmi = () => {
        
        const heightInMeters =  height / 100;
        const bmiValue = weight / (heightInMeters * heightInMeters)
        setBmi(bmiValue.toFixed(2))
    }
    return (
        <div>
            <h2>Bmi Calc</h2>
            <input type='number' placeholder='height in Cm' value={height} onChange={(e) => setHeight(e.target.value)} />
            <input type='number' placeholder='weight in Kg' value={weight} onChange={(e) => setWeight(e.target.value)} /><br></br><br></br>
            <button onClick={CalculateBmi}>Bmi Calculator</button>
            {bmi && <h3>Your BMI is:{bmi}</h3>}

        </div>
    )

}
export default BmiCalc
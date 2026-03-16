import React, { useState } from 'react'
const CalculateEmi = () => {
    const [loanAmount, setLoanAmount] = useState()
    const [interstRate, setInterstRate] = useState()
    const [tenure, setTenure] = useState()
    const [emi, setEmi] = useState()

const EmiCalc = () => {
    const P = parseFloat(loanAmount)
    const R = parseFloat(interstRate) / 12 / 100
    const N = parseFloat(tenure)
    const emiValue =
        (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)
    setEmi(emiValue.toFixed(2))

}
    return (
        <div>
            <h2>EmiCalc</h2>
            <input placeholder='loanAmount' value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
            <input placeholder='interst' value={interstRate} onChange={(e) => setInterstRate(e.target.value)} />
            <input placeholder='tenure' value={tenure} onChange={(e) => setTenure(e.target.value)} /><br></br>
            {/* <input placeholder='emi' value={emi} onChange={(e) => setEmi(e.target.value)} /> */}
<button onClick={EmiCalc}>Emi Calc</button>
{emi&&<h3>Your EMI is:{emi}</h3>}

        </div>
    )
}

export default CalculateEmi
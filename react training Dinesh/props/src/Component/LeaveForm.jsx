import React, { useEffect, useState } from 'react'
import *as yup from "yup"
import { useFormik } from 'formik'

function LeaveForm() {
    const [data, setData] = useState({
        EmployeeName: "",
        LeaveType: "",
        from: "",
        to: "",
        Reason: "",
        LeaveDays:""
    })
    const [employee, setEmployee] = useState([])
    const schema = yup.object().shape({
        EmployeeName: yup.string().min(3).required(),
        from: yup.date().required(),
        to: yup.date().required(),
        Reason: yup.string().min(10).required()
    })
    let formik = useFormik({
        initialValues: data,
        validationSchema: schema,
        onSubmit: (values) => {
            handleForms(values)
        }
    })
    console.log(formik);
    function handleForms(values) {
        console.log(values);
        setEmployee([...employee, values])

    }
    function handleDelete(index) {
        const filtered = employee.filter((_, i) => i !== index)
        setEmployee(filtered)
    }
    useEffect(()=>{
        if(formik.values.from&&formik.values.to){
            const fromDate=new Date(formik.values.from)
            const toDate=new Date(formik.values.to)
            const diffTime=toDate-fromDate
            const diffDays=diffTime/(1000*60*60*24)+1
            if(diffDays>0){
                formik.setFieldValue("LeaveDays",diffDays)
            }
        }
    },[formik.values.from,formik.values.to])


    return (
        <div><h3>LeaveForm</h3>
            <form onSubmit={formik.handleSubmit}>
                <input type='text' name='EmployeeName' value={formik.values.EmployeeName} onBlur={formik.handleBlur}
                    onChange={formik.handleChange}></input>
                {formik.touched.EmployeeName && formik.errors.EmployeeName &&
                    <p>{formik.errors.EmployeeName}</p>}
                <select name='LeaveType' value={formik.values.LeaveType} onBlur={formik.handleBlur}
                    onChange={formik.handleChange}>
                    <option value=''>Leave Type</option>
                    <option value='Sicke leave'>Sick Leave</option>
                    <option value='Casual leave'>Casual Leave</option>
                    <option value='Paid leave'>Paid Leave</option>
                </select>
                <input type='date' name='from' value={formik.values.from}
                    onBlur={formik.handleBlur}
                    onChange={formik.handleChange}
                ></input>{formik.touched.from && formik.errors.from &&
                    <p>{formik.errors.from}</p>}
                <input type='date' name='to' value={formik.values.to} onBlur={formik.handleBlur}
                    onChange={formik.handleChange}></input> {formik.touched.to && formik.errors.to &&
                        <p>{formik.errors.to}</p>}

                <textarea name='Reason' value={formik.values.Reason} onBlur={formik.handleBlur}
                    onChange={formik.handleChange}></textarea>
                {formik.touched.Reason && formik.errors.Reason &&
                    <p>{formik.errors.Reason}</p>}
                    <input type='text' name='LeaveDays' value={formik.values.LeaveDays}></input>
                <button type='submit'>submit</button>
            </form>
            {employee.length > 0 && (
                <table border='1' cellPadding='6'>
                    <thead>
                        <tr>
                            <th>Employee Name</th>
                            <th>leave type</th>
                            <th>Reason</th>
                            <th>Leave Days</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employee.map((i, index) => (
                            <tr key={index}>
                                <td>{i.EmployeeName}</td>
                                <td>{i.LeaveType}</td>
                                <td>{i.Reason}</td>
                                <td>{i.LeaveDays}</td>
                                <td><button onClick={() => handleDelete(index)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

        </div>
    )
}

export default LeaveForm
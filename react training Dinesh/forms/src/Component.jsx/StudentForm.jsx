import React, { useState } from 'react'
import * as yup from "yup"
import { useFormik } from 'formik'
function StudentForm() {
    const [data, setData] = useState({
        name: "",
        email: "",
        Department: ""
    })
    const [student, setStudents] = useState([])

    const schema = yup.object().shape({
        name: yup.string().min(3).required(),
        email: yup.string().email().required(),
        Department: yup.string().required()



        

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
        setStudents([...student, values])

    }
    function handleDelete(index) {
        const filtered = student.filter((_, i) => i !== index)
        setStudents(filtered)
    }
    return (
        <div>
            <h3>StudentForm</h3>
            <form onSubmit={formik.handleSubmit}>
                <input type='text' name='name' value={formik.values.name} onBlur={formik.handleBlur}
                    onChange={formik.handleChange} placeholder='Enter Your Name'></input>
                {formik.touched.name && formik.errors.name &&
                    <p>{formik.errors.name} </p>} <br></br>

                <input type='email' name='email' value={formik.values.email} onBlur={formik.handleBlur}
                    onChange={formik.handleChange} placeholder='Enter Your email'></input>
                {formik.touched.email && formik.errors.email &&
                    <p>{formik.errors.email} </p>}<br></br>
                <select name='Department' value={formik.values.Department} onBlur={formik.handleBlur}
                onChange={formik.handleChange}>
                    <option value="">Department</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="Mern">Mern</option>
                </select><br></br>
                <button type='submit'>Submit</button>
            </form>
            {student.length > 0 && (
                <table border='1' cellPadding='5'>
                    <thead>
                        <tr>
                            <th>name</th>
                            <th>email</th>
                            <th>Department</th>
                        </tr>
                    </thead>
                    <tbody>
                        {student.map((i, index) => (
                            <tr key={index}>
                                <td>{i.name}</td>
                                <td>{i.email}</td>
                                <td>{i.Department}</td>
                                <td><button onClick={() => handleDelete(index)}>Delete</button></td>
                            </tr>

                        ))}
                    </tbody></table>
            )}
        </div>
    )
}

export default StudentForm
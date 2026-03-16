import React, { useState } from 'react'
import * as yup from "yup"
import { useFormik } from 'formik'

function UserAddDelete() {
    const [details, setDetails] = useState({
        name: "",
        age: "",
        role: ""
    })
    const [person, setPerson] = useState([])

    const schema = yup.object().shape({
        name: yup.string().min(3).required("Please Fill The Name"),
        age: yup.string().matches(/^\d+$/, "Fill The Current Age").length(2),
        role: yup.string().required("Please fill the Your Role")


    })
    let formik = useFormik({


        initialValues: details,
        validationSchema: schema,
        onSubmit: (values) => {
            handleForms(values)

        }

    })
    console.log(formik);



    function handleForms(values) {
        console.log(values);
        setPerson([...person, values])


    }

    function handleDelete(index) {
        const filtered = person.filter((_, i) => i !== index)
        setPerson(filtered)
    }



    return (
        <div>
            <h4>UserAddDelete</h4>
            <form onSubmit={formik.handleSubmit}>
                <input type='text' name='name' value={formik.values.name} onBlur={formik.handleBlur} onChange={formik.handleChange} placeholder='name'></input>
                {formik.touched.name && formik.errors.name &&
                    <p>{formik.errors.name}</p>}<br></br>
                <input type='text' name='age' value={formik.values.age} onBlur={formik.handleBlur} onChange={formik.handleChange} placeholder='age'></input>
                {formik.touched.age && formik.errors.age &&
                    <p>{formik.errors.age}</p>}<br></br>
                <select name='role' value={formik.values.role} onBlur={formik.handleBlur} onChange={formik.handleChange}>
                    <option value="" >Role</option>
                    <option value="teacher" >Teacher</option>
                    <option value="Doctor" >Doctor</option>
                    <option value="Developer" >Developer</option>


                </select><br></br>
                <button type='submit'>Submit</button>

            </form>

            {/* {person && person.map((i,index) => (
                <p>{i.name}------{i.age}-----{i.role}----
                <button onClick={()=>handleDelete(index)}>delete</button></p>
            ))} */}


            {person.length > 0 && (
                <table border="1" cellPadding="10">
                    
                        <thead>
                            <tr>
                                <th> Name: </th>
                                <th> Age :</th>
                                <th> Role :</th>
                            </tr>
                        </thead>
                    
                    <tbody>
                        {person.map((i, index) => (
                              <tr key={index}>
                                <td>{i.name}</td>
                                <td>{i.age}</td>
                                <td>{i.role}</td>
                                <td><button onClick={() => handleDelete(index)}>delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}


        </div>
    )
}

export default UserAddDelete














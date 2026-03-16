import React, { useState } from 'react'
import * as yup from "yup"
import { useFormik } from 'formik'

function FormValidation() {
    const [details, setDetails] = useState({
        username:"",
        email:"",
        mobile:""
    })

    const schema = yup.object().shape({
        username:yup.string().min(3).required("username can not be blank"),
        email:yup.string().email().required(),
        mobile:yup.string().matches(/^\d+$/,"mobile number must be digits").length(10,"mobile must be 10 digits")
    })

    let formik = useFormik({
        initialValues:details,
        validationSchema:schema,
        onSubmit: (values) => {
            console.log(values);
            
        }
    })

    console.log(formik);

    




  return (
    <div>FormValidation
        <form onSubmit={formik.handleSubmit}>
            <input type='text' name='username' onBlur={formik.handleBlur} onChange={formik.handleChange} ></input>
           
           { formik.touched.username && formik.errors.username &&
            <p>{formik.errors.username}</p>
           }
            <input type='text' name='email' onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
               { formik.touched.email && formik.errors.email &&
              <p>{formik.errors.email}</p>
               }
            <input type='text' name='mobile' onBlur={formik.handleBlur} onChange={formik.handleChange}></input>
               { formik.touched.mobile && formik.errors.mobile &&
              <p>{formik.errors.mobile}</p>
               }
            <button>Submit</button>
        </form>
    </div>
  )
}

export default FormValidation
//npm i yup
//npm i formik

/*kfkgjf
djdkgdk
dkjdkf
*/
import React from 'react'
import { useParams } from 'react-router-dom'

function UseParamshook() {

    let {id} = useParams()
  return (
    <div>UseParamshook
        {id}
    </div>
  )
}

export default UseParamshook
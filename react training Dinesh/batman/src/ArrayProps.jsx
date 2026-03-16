import React from 'react'
import ArrayPropsChild from './ArrayPropsChild'

function ArrayProps() {

    const colors = ["red", "blue", "green", "yellow", "orange"]

    return (
        <div>
            <h3>Color List</h3>
            <ArrayPropsChild colors={colors} />
        </div>
    )
}

export default ArrayProps

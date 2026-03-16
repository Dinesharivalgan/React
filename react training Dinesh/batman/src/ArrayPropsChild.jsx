import React from 'react'

const ArrayPropsChild = ({ colors }) => {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {colors.map((color, index) => (
        <div
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: color,
            borderRadius: "5px"
          }}
        />
      ))}
    </div>
  )
}

export default ArrayPropsChild

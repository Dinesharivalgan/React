import React, { useState } from 'react'

const CharacterLimit = () => {
  const [text, setText] = useState("")
  const maxLimit = 100

  const handleChange = (e) => {
    const value = e.target.value

    if (value.length <= maxLimit) {
      setText(value)
    }
  }

  return (
    <div>
      <h3>Character Limit</h3>

      <input
        type="text"
        placeholder="Type"
        value={text}onChange={handleChange}
         style={{color: text.length >= 95 ? "red" : "black", borderColor: text.length >= 95 ? "red" : "black"
        }}
      />

      <h4 style={{ color: text.length >= 95 ? "red" : "black" }}>
        {text.length} / {maxLimit}
      </h4>
    </div>
  )
}

export default CharacterLimit

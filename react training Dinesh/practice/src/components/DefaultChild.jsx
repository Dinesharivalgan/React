import React from 'react'
import PropsDefaultChild from './PropsDefaultChild'
import UseStateHook from './UseStateHook'

function DefaultChild() {
  return (
    <div>DefaultChild
<PropsDefaultChild>
    <input type='text'></input>
    <button>click</button>

</PropsDefaultChild>

<PropsDefaultChild>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo molestiae beatae assumenda quibusdam! Quia reiciendis adipisci ipsa dicta 
        facere numquam officia repudiandae consectetur nulla modi, id quos dolor est cum.</p>
</PropsDefaultChild>
<PropsDefaultChild>
    <UseStateHook />
</PropsDefaultChild>
    </div>
  )
}

export default DefaultChild
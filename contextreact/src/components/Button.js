import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalContext'

function Button() {
    let {name, age} = useContext(GlobalContext)
  return (
    <div>
        <h1>{name} ; {age}</h1>
    </div>
  )
}

export default Button
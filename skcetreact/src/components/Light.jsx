import React, { useState } from 'react'

function Light() {
    let [onoff, setonoff] = useState(false)
  return (
    <div className='form'>
        <center><div className='lit' style={onoff ? {backgroundColor : "black"} : {backgroundColor : "white"}}>
            {onoff ? <h2>Good Night Sweet Dreams</h2> : <h2>Good Morning Have a Nice Day</h2>}
            {onoff ? <img src='/off.webp'/>: <img src='/light2.webp'/>}
        </div></center>
       <br/>
        <center><button onClick={()=>{
            setonoff(!onoff)
        }}>CLICK</button></center>
    </div>
  )
}

export default Light
// ---------------------------------------------------------------------------------------

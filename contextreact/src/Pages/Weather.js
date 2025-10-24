import React, { useState } from 'react'

function Weather() {
    let [weather,setweather]=useState("")


    
  return (
    <div>
       <center> <h2>Weather checker</h2>
        <input type='text' placeholder='enter location'/>
        <br/>
        <button onClick={(event)=>{
            setweather("See out side to check weather")
        }}>Check Weather</button>
        <h5>{weather}</h5>
        </center>
    </div>
  )
}

export default Weather
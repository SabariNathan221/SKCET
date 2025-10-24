// using function component

// import React from 'react'

// function Button(props) {
//   console.log(props);
  
//   return (
//     <div>
//         <h1>{props.name}{props.title}</h1>
//         {/* <p>{props.title}</p> */}
//     </div>
//   )
// }

// export default Button
// -------------------------------------------------------------------------

// using class component


// import { Component } from 'react';

// class Button extends Component{
  
//   render(){
//     return(
//       <h1>Hello World{this.props.name}{this.props.title}</h1>
//     )
//   }
// }

// export default Button
// ----------------------------------------------------------------------------------------
// import React from 'react'
// import { useState } from 'react'

// function Button(props) {

//   const today=new Date()

//   const day={
//     weekday:"long",
//     year:"numeric",
//     month:"long",
//     day:"numeric"
//   }
   
  
//    let [datetoday,setdatetoday]=useState(" ")
//    const clikcbtn=()=>{
//    console.log("button is clicked");
//    setdatetoday(today.toLocaleDateString("en-US",day))
   
//    }
//   return (
    
//        <div >
//         <h2>Hello Rakesh</h2>
//         <p>Welcome to the Project</p>
//         <p>Click button to see today date </p>
//         <button onClick={clikcbtn}>DO something</button>
//         <p>{datetoday}</p>
     
//       {/* <h2>Name:{props.name}</h2>
//       <h4>Username:{props.username}</h4>
//       <h5>Email:{props.email}</h5>
//      <h5>About: {props.about}</h5>  */}
//        </div>
    
//   )
// }
// export default Button
// export default Button
// ------------------------------------------------------------------------------------------
//  import { useState } from 'react'

//  function Button() {
//   const [country,setCountry]=useState("India")

//   return(
//     <div>
//       <h1>My Country is {country}</h1>
//     </div>
//   )
//  }
//   export default Button
// --------------------------------------------------------------------------------------------
// import React from 'react'
// import { useState } from 'react'

// function Button() {
//   const today=new Date()

//   const day={
//     weekday:"long",
//     year:"numeric",
//     month:"long",
//     day:"numeric"
//   }

//   let [datetoday,setdatetoday]=useState(" ")

//   const clickbtn3=()=>{
//     setdatetoday(today.toLocaleDateString("en-US",day))
//   }
//   const clickbtn4=()=>{
//     setdatetoday(" ")
//   }
//     let [a,seta]=useState(0)
//   const clickbtn1=()=>{
//     seta(a+1)
//   }
//   const clickbtn2=()=>{
//     if(a>0){
//         seta(a-1)
//     }
    
//   }

//   return(
//     <div>
//     <button onClick={clickbtn3}>click</button>
//     <p>{datetoday}</p>
//     <button onClick={clickbtn4}>unclick</button>
//             <h2>Count the number</h2>
//             <button onClick={clickbtn1}>plus</button>
//             <button onClick={clickbtn2}>minus</button>
//             <h3>{a}</h3>
//     </div>
//   )

// }
// export default Button
// ---------------------------------------------------------------------------------------------
// import React, { use } from 'react'
// import { useState } from 'react'

// function Button() {
   
//  let [a,seta]=useState(0)
//   const clickbtn1=()=>{
//     seta(a+1)
//   }
//   const clickbtn2=()=>{
//     if(a>0){
//         seta(a-1)
//     }
    
//   }
//   return(
//        <div>
            //   <h2>Count the number</h2>
            // <button onClick={clickbtn1}>plus</button>
            // <button onClick={clickbtn2}>minus</button>
            // <h3>{a}</h3>
//        </div>
//   )
// }

// export default Button
// ---------------------------------------------------------------------------------------------

// import React from 'react'
// import { useState } from 'react'

// function Button(props) {
//   let[show,setshow]=useState(false)

//   return(
//     <div>
//       {show ? <h1>Hello {props.name}</h1> : null}
//          <button onClick={()=>{
//           setshow(!show)
//          }}>Click to show</button>
//     </div>
//   )
// }

// export default Button
// -----------------------------------------------------------------------------------

import React from 'react'

function Button() {
  let[show,setshow]=React.useState(false)
  return (
    <div>

   
    <div  style={show? {backgroundColor:"green"}:{backgroundColor:"blue"}} >
      <img src='./logo192.png' alt='logo' width='20%' height='30%'/>
      <br/>
      
    </div>
    <center><button onClick={()=>{
        setshow(!show)
      }}>click</button></center>
     </div>
  )
}

export default Button
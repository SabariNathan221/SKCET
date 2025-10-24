// import React, { useRef, useState } from 'react'

// function Form() {
//     let fullnameref=useRef()
//     // let [fullname1,setfullname]=useState("")
//     let [list,setlist]=useState(["Eat Five Star","Do Nothing"])
//   return (
//     <div className='form'> 
    
//         <form onSubmit={(event)=>{
//             event.preventDefault()
          
//             let inputValue=fullnameref.current.value
//             // setfullname(fullnameref.current.value)
//             setlist([...list,inputValue])
//         }}>
//             <label for ="fullname">NAME:</label>
//             <br/>
//             <input id="fullname" type='text' placeholder='Enter your name' ref={fullnameref}/>
//             {/* <h1>{fullname1}</h1> */}
//             <br/>
//             <button >Submit</button> 
//             <ol>
//                 {list.map((itm)=>{
//                     return <li>{itm}</li>
//                 })}
//             </ol>
//         </form>
//     </div>
//   )
// }

// export default Form

// import React, { useReducer, useRef, useState } from 'react'

// function Form() {
//     let emailinputref=useRef()
//     let passwordref=useRef()
//     let [formdata,setformdata]=useState("")
//   return (
//     <div>
//         <form onSubmit={(event)=>{
//             event.preventDefault()

//         }}>
//             <input type='email' placeholder='enter email' ref={emailinputref}/>
//             <input type='password' placeholder='enter password' ref={passwordref}/>
//            <button>Submit</button>
//         </form>
//     </div>
//   )
// }

// export default Form

import React, { useRef } from "react";


function LoginForm() {
  
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const ageinputref=useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault(); 

    const formData = {
      email: emailInputRef.current.value,
      password: passwordInputRef.current.value,
      age: ageinputref.current.value,
    };

    console.log("Form Data Submitted:", formData);
    emailInputRef.current.value = "";
    passwordInputRef.current.value = "";
    ageinputref.current.value="";
    emailInputRef.current.focus();
  };

  return (
   <center>

   <div className="login">
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit} >
        <div >
          <label for="email">Email:</label>
          <input
            typ e="email"
            id="email"
            ref={emailInputRef}
            placeholder="Enter your email"
          //  required
            
          />
        </div>

        <div>
          <label for="password">Pass:</label>
          <input
            type="password"
            id="password"
            ref={passwordInputRef}
            placeholder="Enter your password"
            required
            
          />
        </div>
        <div>
          <label for="age">Age</label>
          <input 
             type="number"
             id="age"
             ref={ageinputref}
             placeholder="Enter your age"
             required
          />
        </div>
        <button type="submit">
          Login
        </button>
      </form>
    </div>
    </center> 
  );
}

export default LoginForm;
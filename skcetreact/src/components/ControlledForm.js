    import React, { useState } from 'react'

    function ControlledForm() {

        let [fullname,setfullname]=useState({
            Fullname:"",
            email:"",
            age:29
        })
        
    return (
        
        <div className='form'>
            <center><form onSubmit={(event)=>{
                event.preventDefault()
                console.log(fullname);
                
            }}>
                <input type='text' placeholder='Enter name' name='fullname' value={fullname.name}
                onChange={(event)=>{
                    setfullname({
                        ...fullname,
                        Fullname:event.target.value
                    })
                }}/>
                <input type='email' placeholder='Enter email' name='email' value={fullname.email}
                onChange={(event)=>{
                    setfullname({
                        ...fullname,
                        email:event.target.value
                    })
                }}/>
                <input type='number' placeholder='Enter age' name='age' value={fullname.age}
                onChange={(event)=>{
                    setfullname({
                        ...fullname,
                        age:event.target.value
                    })
                }}/>
                <br/>   
            <button>CLICK</button>
            </form></center>
        </div>
        
    )
    }

    export default ControlledForm
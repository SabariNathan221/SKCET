import React, { useEffect } from 'react'

function App2(props) {
    useEffect(()=>{
        console.log("App2 component is mounted");
        
        return ()=>{
            console.log("App2 is unmounted");
            
        }
    },[])
  return (
    <div><h1>hello</h1></div>
    
  )
}

export default App2
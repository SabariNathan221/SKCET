// import { Component } from "react"; 

// class Child extends Component{

// //    constructor(props){
// //       super(props)
// //         // this.state={show}
        
         
// //     }

//     componentDidMount(){
//       console.log("mounted");
      
     
//     }
//     componentWillUnmount(){
//       console.log("unmounted")
//     }

 
    
//   render(){
//     return(
//             <div>
              
//               <h1>child component</h1>
//             </div>
//     )
//   }
// }

// export default Child

import React from 'react'

function Child() {
 
  // let number=[1,2,3,4,5]
  // let newnumber=[...number,6,7,8,9]
  // console.log(newnumber);
  let user={name:"rakesh",age:20}
  let updateuser={...user,age:29}
  console.log(user);
  
  console.log(updateuser);
  
  return (
    <div>
     
      <h2>hello world</h2>
    </div>
  )
}

export default Child


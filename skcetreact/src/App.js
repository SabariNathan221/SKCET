// // import logo from './logo.svg';
// import './App.css';
// import Form from './components/Form';

// function App() {
//   // let arr=[{
//   //   names:"Sabari",
//   //   age:19
//   //  },
//   //  {
//   //   names:"Dhanush",
//   //   age:20
//   //  }
//   // ]
//   return (
//      <div>
//       {/* {arr.map((itm)=>{
//         return <div>
//                <h1>{itm.names}</h1>
//                <h1>{itm.age}</h1>
//             </div>

//       })} */}
//       <Form />
       
//     </div>
//   );
// }

// export default App;
// ----------------------------------------------------------------------------------------------------
// import { Component } from "react";
// // import Button from "./components/Button";
// import './App.css';
// // import Light from "./components/Light";
// import ControlledForm from "./components/ControlledForm";
// import Form from "./components/Form";
// import Child from "./components/Child";

// class App extends Component{
//   render(){
//     return (
//       <div>
//         {/* <h1>Sathish </h1>
         
//         <Button name="Sathish" username="sathish123" email="sathish123@gmail.com" about="I am a developer"/>
//         {/* <Button name="Kumar" username="kumar123" email="kumar321@gmail.com" about="I am a tester"/>
//         <Button name="Raja" username="raja123" email="raja098@gmail.com" about="I am a designer"/>  
//          */}
//          {/* <Light /> */}
//          {/* <ControlledForm /> */}
//          {/* <Form /> */}
//          <Child />
//       </div>
//     )
//   }
// }

// export default App;
// -------------------------------------------------------------------------------------------------
// import { Component } from "react";
// import Child from "./components/Child";
// import App2 from "./App2";
// import LoginForm from "./components/Form";
// import './App.css';

// class App extends Component{
//   constructor(props){
//     super(props)
//       this.state={show:false}
//       console.log("Consttructor called")
//   }
//   render(){
//     return(
//             <div>
//                {/* <h1>{this.state.count}</h1>
//               {this.state.show ? <Child /> :null}
//               <button onClick={()=>{
                
//                 if(this.state.show===true){
//                   this.setState({show:false});
//                 }
//                 else{
//                   this.setState({show:true});
//                 }
//               }}>click</button> */}
//               {/* <App2 /> */}
//               {/* <LoginForm /> */}
//               <Child />
//             </div>
//     )
//   }

// }

// export default App
// --------------------------------------------------------------------
import React from 'react'
import { Component } from "react";
import './App.css';
import Child from './components/Child';
import Weather from './components/Weather';


function App() {
  return (
    <div>
      {/* <Child /> */}
      <Weather />
    </div>
  )
}

export default App
// Day 1
// // console.log("Hello world");
// // ------------------------------------------------------
// // let arr=[15,19,12,20]
// // const a=arr.map((a,b,c)=>{
// //     if(a>=18){
// //         return "Eligible"
// //     }
// //     else{
// //         return "Not eligible"
// //     }
// // })
// // console.log(a)
// // ------------------------------------------------------
// // let arr1=[15,19,12,20]
// // arr1.forEach((a,b,c)=>{
// //     if(a>=18){
// //         console.log( "Eligible")
// //     }
// //     else{
// //        console.log( "Not Eligible")

// //     }
// // })

// // const j=arr1.filter((a)=>{
// //     return a>=18
// // })
// // console.log(j)  
// // ------------------------------------------------------
// Day 2
// let promise=new Promise((resolve,reject)=>{
//     console.log("asd")
//     resolve()
// })

// promise.then(()=>{
//     console.log("promise is resolved");
// }).catch(()=>{
//     console.log("promise is rejected");
// }).finally(()=>{
//     console.log("The Problem is completed");  
// })

// ------------------------------------------------------


// fetch('https://jsonplaceholder.typicode.com/todos')
//     .then((res)=>{
//         // console.log(res)
//         return res.json();
//     })
//     .then((data)=>{
//         console.log(data);  
//     })
//     .catch((err)=>{
//         console.log(err);
//     })


// async function getData(){
//     try{
//          let response =await fetch('https://jsonplaceholder.typicode.com/todos');
//          let data =await response.json();
//          console.log("data---->",data);
//     }catch(err){
//           console.log("Some error")
//     }
   
// }
// getData();

// ------------------------------------------------------

let obj={
    name:"John",
    age:30,
    
}
// let {name,age}=obj
console.log({
    ...obj,
    name:"Rakesh"
})
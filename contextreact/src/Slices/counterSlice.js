import { createSlice } from "@reduxjs/toolkit";

let initial={
    count:0
}


 export const counterSlice= createSlice({
     name:"sabari",
     initialState: initial,
     reducers:{
        increment:(state)=>{
            state.count=state.count+1
        }
     } 
 })

export const {increment} =counterSlice.actions

export default counterSlice.reducer

// configureStore()
// createSlice()
// Initial State
// Reducers
// action
// provider()
// useSelector()
// useDispatch()
import { createContext, useState } from "react";

export const GlobalContext=createContext()

function GlobalProvider({children}){
      
    let [value,setvalue]=useState("")
    let [list,setlist]=useState([])

    return<GlobalContext.Provider  value={
        { 
           value,setvalue,list,setlist
        }
    }>
        {children}
    </GlobalContext.Provider>
}

export default GlobalProvider
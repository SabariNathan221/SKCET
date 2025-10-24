import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalContext'


function ToodListManager() {
    let context=useContext(GlobalContext)
    let {value,setvalue,list,setlist}=context

    
  return (
    <div>

        
        <input type="text" placeholder='enter something' />
        <button type='submit' onClick={(event)=>{
            event.preventDefault()
            setvalue(event.target.previousElementSibling.value)
            setlist([...list,event.target.previousElementSibling.value])
            
        }
          
        }>Add</button>
        {list.map((itm)=>{
            return <ul>
                <li>{itm}</li>
            </ul>
        })

        }
        
    </div>
  )
}

export default ToodListManager
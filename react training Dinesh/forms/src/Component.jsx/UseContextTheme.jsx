import React,{createContext,useState} from 'react'
import UseContextThemeChild1 from './UseContextThemeChild1'

export const dataContext=createContext()

function UseContextTheme() {
    const[theme,setTheme]=useState("light")
    const togleTheme=()=>{
        setTheme(theme==="light"?"dark":"light")
    }
  return (
    <div>
        <dataContext.Provider value={{theme,togleTheme}}>
<UseContextThemeChild1></UseContextThemeChild1>
        </dataContext.Provider>

    </div>
  )
}

export default UseContextTheme
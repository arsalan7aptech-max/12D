import { createContext, useEffect, useState } from "react";

export const ThemeContext=createContext();

export function ThemeProvider({children}){
const [theme,setTheme]=useState("light")
useEffect(()=>{
    const root=document.documentElement;
    if(theme=="light"){
        root.classList.add("light")
        root.classList.remove("dark")
    }else{
        root.classList.add("dark")
        root.classList.remove("light")
    }
},[theme])

const changeTheme=()=>{
    setTheme(theme=="light"?"dark":"light")
}

return(
    <ThemeContext.Provider value={[theme,changeTheme]}>
        {children}
    </ThemeContext.Provider>
)
}
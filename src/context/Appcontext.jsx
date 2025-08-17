import { Children, createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AppContect =createContext();

export const AppContextProvider =(Children)=>{

    const navigate =useNavigate();
    const [user ,setUser] =useState(null)
    const [isSeller ,setIsSeller] =useState(false)

    const value ={navigate,user,setIsSeller,setUser,isSeller}
    return <AppContect.Provider value={value}>
        {Children}
        </AppContect.Provider>

}
export const useAppcontext =()=>{
    return useContext(AppContect)
}

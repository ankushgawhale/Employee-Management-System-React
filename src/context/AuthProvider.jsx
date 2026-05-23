import React, {useState, createContext, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/LocalStorage";

export const AuthContext = createContext();


const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null)
    useEffect(()=>{
        setLocalStorage()
        const {employees, admin} = getLocalStorage();
        setUserData({employees, admin})
    },[])
  const contextValue = userData ? {
    employees: userData.employees,
    admin: userData.admin,
    setUserData
  } : null;

  return (
    <div>
        <AuthContext.Provider value={contextValue}>
            {children} 
        </AuthContext.Provider>
    </div>
  );
};

export default AuthProvider;

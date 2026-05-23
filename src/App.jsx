import React, { useState, useEffect, useContext} from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { setLocalStorage, getLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./context/AuthProvider";
import SignUp from "./components/Auth/SignUp";

function App() {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setloggedInUserData] = useState(null);
  const authData = useContext(AuthContext);
  const [signUp, setSignUp] = useState(false)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setloggedInUserData(userData.data)
    }
  }, []);

  useEffect(() => {
    if (user === "employee" && loggedInUserData && authData) {
      const updatedEmployee = authData.employees.find(
        (e) => e.id === loggedInUserData.id
      );
      if (updatedEmployee) {
        setloggedInUserData(updatedEmployee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: updatedEmployee })
        );
      }
    }
  }, [authData, user]);


  const handleSignUn = () =>{
    setSignUp(true)

  }

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin"}));
    } else if (authData) {
      const employee = authData.employees.find(
        (e) => email == e.email && e.password == password,
      );
      if (employee) {
        setUser("employee");
        setloggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee  }),
        );
      } else {
        alert("Invalid credentials");
      }
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {!user && !signUp && (
  <Login
    handleLogin={handleLogin}
    handleSighUp={handleSignUn}
  />
)}

{signUp && (
  <SignUp
    setUser={setUser}
    setloggedInUserData={setloggedInUserData}
  />
)}
      {user == "admin" && <AdminDashboard changeUser={setUser} data={loggedInUserData} />}
      {user == "employee" && <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />}
    </>
  );
}

export default App;

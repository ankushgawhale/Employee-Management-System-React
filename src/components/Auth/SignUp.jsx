import React, { useState } from "react";

const SignUp = ({ setUser, setloggedInUserData }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const employees =
      JSON.parse(localStorage.getItem("employees")) || [];

    const admin =
      JSON.parse(localStorage.getItem("admin")) || [];

    const newUser = {
      id: Date.now(),
      firstname: formData.name,
      email: formData.email,
      password: formData.password,
      taskNumbers: {
        active: 0,
        completed: 0,
        failed: 0,
        newTask: 0,
      },
      tasks: [],
    };

    // ADMIN
    if (formData.role === "admin") {
      admin.push(newUser);

      localStorage.setItem("admin", JSON.stringify(admin));

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "admin",
          data: newUser,
        })
      );

      setUser("admin");
      setloggedInUserData(newUser);
    }

    // EMPLOYEE
    else {
      employees.push(newUser);

      localStorage.setItem(
        "employees",
        JSON.stringify(employees)
      );

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "employee",
          data: newUser,
        })
      );

      setUser("employee");
      setloggedInUserData(newUser);
    }

    alert("Registration Successful");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[350px]"
      >
        <h1 className="text-2xl font-bold text-center mb-6">
          Registration Form
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4 outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4 outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4 outline-none"
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4 outline-none"
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default SignUp;
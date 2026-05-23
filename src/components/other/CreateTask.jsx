import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const { employees, admin, setUserData } = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [asignTo, setAsignTo] = useState("");
  const [category, setCategory] = useState("");

  const SubmitHandler = (e) => {
    e.preventDefault();

    if (!employees) {
      alert("Error: Employee data not loaded yet.");
      return;
    }

    const assignedEmployee = employees.find(
      (emp) => emp.firstname.toLowerCase() === asignTo.trim().toLowerCase()
    );

    if (!assignedEmployee) {
      alert(`Employee "${asignTo}" not found. Please check the spelling (e.g. Rahul, Ankit, Priya, Sneha, Rohit).`);
      return;
    }

    const taskObj = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    const updatedEmployees = employees.map((emp) => {
      if (emp.id === assignedEmployee.id) {
        const updatedTasks = [...emp.tasks, taskObj];
        const updatedTaskNumbers = {
          ...emp.taskNumbers,
          newTask: (emp.taskNumbers.newTask || 0) + 1,
        };
        return {
          ...emp,
          tasks: updatedTasks,
          taskNumbers: updatedTaskNumbers,
        };
      }
      return emp;
    });

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    setUserData({ employees: updatedEmployees, admin });

    alert(`Task "${taskTitle}" assigned successfully to ${assignedEmployee.firstname}!`);

    setTaskTitle("");
    setCategory("");
    setTaskDate("");
    setAsignTo("");
    setTaskDescription("");
  };
  return (
    <>
      <div className="mx-auto mt-8 max-w-4xl rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-800">
          Create New Task
        </h1>

        <form
          onSubmit={(e) => SubmitHandler(e)}
          className="grid gap-6 md:grid-cols-2"
        >
          {/* Task Title */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">
              Task Title
            </label>

            <input
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value);
              }}
              type="text"
              placeholder="Make a UI Design"
              className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Assign To */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">
              Assign To
            </label>

            <input
              value={asignTo}
              onChange={(e) => {
                setAsignTo(e.target.value);
              }}
              type="text"
              placeholder="Employee Name"
              className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Date</label>

            <input
              value={taskDate}
              onChange={(e) => {
                setTaskDate(e.target.value);
              }}
              type="date"
              className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">Category</label>

            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              type="text"
              placeholder="Design, Dev, etc"
              className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Description */}
          <div className="flex flex-col md:col-span-2">
            <label className="mb-2 font-semibold text-gray-700">
              Description
            </label>

            <textarea
              value={taskDescription}
              onChange={(e) => {
                setTaskDescription(e.target.value);
              }}
              rows="6"
              placeholder="Enter task details..."
              className="resize-none rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            ></textarea>
          </div>

          {/* Button */}
          <div className="md:col-span-2">
            <button className="w-full rounded-lg bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateTask;

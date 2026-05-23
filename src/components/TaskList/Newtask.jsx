import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const Newtask = ({ data, employee }) => {
  const { employees, admin, setUserData } = useContext(AuthContext);

  const acceptTaskHandler = () => {
    if (!employees || !employee) return;

    const updatedEmployees = employees.map((emp) => {
      if (emp.id === employee.id) {
        const updatedTasks = emp.tasks.map((task) => {
          if (task.taskTitle === data.taskTitle) {
            return { ...task, newTask: false, active: true };
          }
          return task;
        });

        const updatedTaskNumbers = {
          ...emp.taskNumbers,
          newTask: Math.max(0, (emp.taskNumbers.newTask || 0) - 1),
          active: (emp.taskNumbers.active || 0) + 1,
        };

        return {
          ...emp,
          tasks: updatedTasks,
          taskNumbers: updatedTaskNumbers,
        };
      }
      return emp;
    });

    localStorage.setItem('employees', JSON.stringify(updatedEmployees));
    setUserData({ employees: updatedEmployees, admin });
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Top Section */}
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-yellow-500 px-4 py-1 text-sm font-semibold tracking-wide text-white shadow">
          {data.category}
        </span>

        <h4 className="text-sm font-medium text-gray-500">
          {data.taskDate}
        </h4>
      </div>

      {/* Title */}
      <h2 className="mb-4 text-2xl font-bold text-gray-800">
        {data.taskTitle}
      </h2>

      {/* Description */}
      <p className="mb-6 leading-relaxed text-gray-600">
        {data.taskDescription}
      </p>

      {/* Button */}
      <button
        onClick={acceptTaskHandler}
        className="w-full rounded-xl bg-yellow-500 px-4 py-3 font-semibold text-white transition hover:bg-yellow-600 active:scale-95 cursor-pointer"
      >
        Accept Task
      </button>
    </div>
  );
};

export default Newtask;
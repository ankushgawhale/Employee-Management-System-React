import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AcceptTask = ({ data, employee }) => {
  const { employees, admin, setUserData } = useContext(AuthContext);

  const completeTaskHandler = () => {
    if (!employees || !employee) return;

    const updatedEmployees = employees.map((emp) => {
      if (emp.id === employee.id) {
        const updatedTasks = emp.tasks.map((task) => {
          if (task.taskTitle === data.taskTitle) {
            return { ...task, active: false, completed: true };
          }
          return task;
        });

        const updatedTaskNumbers = {
          ...emp.taskNumbers,
          active: Math.max(0, (emp.taskNumbers.active || 0) - 1),
          completed: (emp.taskNumbers.completed || 0) + 1,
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

  const failTaskHandler = () => {
    if (!employees || !employee) return;

    const updatedEmployees = employees.map((emp) => {
      if (emp.id === employee.id) {
        const updatedTasks = emp.tasks.map((task) => {
          if (task.taskTitle === data.taskTitle) {
            return { ...task, active: false, failed: true };
          }
          return task;
        });

        const updatedTaskNumbers = {
          ...emp.taskNumbers,
          active: Math.max(0, (emp.taskNumbers.active || 0) - 1),
          failed: (emp.taskNumbers.failed || 0) + 1,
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
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-red-500 px-4 py-1 text-sm font-semibold tracking-wide text-white shadow">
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

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={completeTaskHandler}
          className="flex-1 rounded-xl bg-green-500 px-4 py-3 font-semibold text-white transition hover:bg-green-600 active:scale-95 cursor-pointer"
        >
          Mark as Completed
        </button>

        <button
          onClick={failTaskHandler}
          className="flex-1 rounded-xl bg-red-500 px-4 py-3 font-semibold text-white transition hover:bg-red-600 active:scale-95 cursor-pointer"
        >
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
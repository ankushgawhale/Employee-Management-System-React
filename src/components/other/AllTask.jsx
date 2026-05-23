import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {

  const userData = useContext(AuthContext);

  if (!userData) {
    return <h1>Loading...</h1>;
  }

  const { employees } = userData;

  return (
    <div className="mt-8 rounded-2xl bg-white p-6 shadow-xl">

      {/* Heading */}
      <div className="mb-5 flex items-center justify-between border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">
          All Tasks
        </h1>

        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          View All
        </button>
      </div>

      {/* Table Header */}
      <div className="mb-3 hidden rounded-lg bg-gray-200 px-5 py-3 font-semibold text-gray-700 md:flex">
        <h2 className="w-1/3">Employee Name</h2>
        <h3 className="w-1/3">Task</h3>
        <h5 className="w-1/3">Status</h5>
      </div>

      {/* Task List */}
      <div className="space-y-4">

        {employees.map((emp, index) => (

          emp.tasks.map((task, i) => {

            let status = "";
            let color = "";

            if (task.newTask) {
              status = "New";
              color = "bg-yellow-500";
            }

            if (task.active) {
              status = "Active";
              color = "bg-blue-500";
            }

            if (task.completed) {
              status = "Completed";
              color = "bg-green-500";
            }

            if (task.failed) {
              status = "Failed";
              color = "bg-red-500";
            }

            return (
              <div
                key={`${index}-${i}`}
                className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center"
              >

                <h2 className="w-1/3 text-lg font-semibold text-gray-800">
                  {emp.firstname}
                </h2>

                <h3 className="w-1/3 text-gray-600">
                  {task.taskTitle}
                </h3>

                <h5
                  className={`mt-2 w-fit rounded-full px-3 py-1 text-sm font-semibold text-white md:mt-0 ${color}`}
                >
                  {status}
                </h5>

              </div>
            );
          })

        ))}

      </div>
    </div>
  );
};

export default AllTask;
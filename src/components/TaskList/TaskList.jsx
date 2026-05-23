import React from "react";
import AcceptTask from "./AcceptTask";
import Newtask from "./Newtask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ data }) => {
  return (
    <div className="min-h-screen bg-gray-100 p-5">

      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Task Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {data.tasks.map((elem, ind) => {
          if (elem.newTask) {
            return (
              <div
                key={ind}
                className="rounded-xl bg-white p-4 shadow"
              >
                <h2 className="mb-4 text-lg font-semibold text-yellow-600">
                  New Task
                </h2>
                <Newtask data={elem} employee={data} />
              </div>
            );
          }

          if (elem.active) {
            return (
              <div
                key={ind}
                className="rounded-xl bg-white p-4 shadow"
              >
                <h2 className="mb-4 text-lg font-semibold text-red-600">
                  Accepted Task
                </h2>
                <AcceptTask data={elem} employee={data} />
              </div>
            );
          }

          if (elem.completed) {
            return (
              <div
                key={ind}
                className="rounded-xl bg-white p-4 shadow"
              >
                <h2 className="mb-4 text-lg font-semibold text-green-600">
                  Completed Task
                </h2>
                <CompleteTask data={elem} />
              </div>
            );
          }

          if (elem.failed) {
            return (
              <div
                key={ind}
                className="rounded-xl bg-white p-4 shadow"
              >
                <h2 className="mb-4 text-lg font-semibold text-blue-600">
                  Failed Task
                </h2>
                <FailedTask data={elem} />
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default TaskList;
import React from "react";

function TaskListNumbers({ data }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">

      {/* New Task */}
      <div className="rounded-xl bg-blue-500 p-5 text-white shadow">
        <h2 className="text-3xl font-bold">
          {data.taskNumbers.newTask}
        </h2>

        <h3 className="mt-2 text-lg font-medium">
          New Task
        </h3>
      </div>

      {/* Completed Task */}
      <div className="rounded-xl bg-green-500 p-5 text-white shadow">
        <h2 className="text-3xl font-bold">
          {data.taskNumbers.completed}
        </h2>

        <h3 className="mt-2 text-lg font-medium">
          Completed
        </h3>
      </div>

      {/* Accepted Task */}
      <div className="rounded-xl bg-yellow-500 p-5 text-white shadow">
        <h2 className="text-3xl font-bold">
          {data.taskNumbers.active}
        </h2>

        <h3 className="mt-2 text-lg font-medium">
          Accepted
        </h3>
      </div>

      {/* Failed Task */}
      <div className="rounded-xl bg-red-500 p-5 text-white shadow">
        <h2 className="text-3xl font-bold">
          {data.taskNumbers.failed}
        </h2>

        <h3 className="mt-2 text-lg font-medium">
          Failed
        </h3>
      </div>

      {/* Total Tasks */}
      <div className="rounded-xl bg-purple-500 p-5 text-white shadow">
        <h2 className="text-3xl font-bold">
          {data.tasks.length}
        </h2>

        <h3 className="mt-2 text-lg font-medium">
          Total Tasks
        </h3>
      </div>

    </div>
  );
}

export default TaskListNumbers;
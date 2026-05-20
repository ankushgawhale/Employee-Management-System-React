import React from "react";

function TaskListNumbers() {
  return (
    <>
      <div className="flex flex-wrap gap-5 mt-10">
        
        <div className="bg-blue-500 text-white rounded-xl p-6 w-[220px] shadow-lg">
          <h2 className="text-4xl font-bold">1</h2>
          <h3 className="text-xl mt-2 font-semibold">New Task</h3>
        </div>

        <div className="bg-green-500 text-white rounded-xl p-6 w-[220px] shadow-lg">
          <h2 className="text-4xl font-bold">3</h2>
          <h3 className="text-xl mt-2 font-semibold">Completed Task</h3>
        </div>

        <div className="bg-yellow-500 text-white rounded-xl p-6 w-[220px] shadow-lg">
          <h2 className="text-4xl font-bold">0</h2>
          <h3 className="text-xl mt-2 font-semibold">Accepted Task</h3>
        </div>

        <div className="bg-red-500 text-white rounded-xl p-6 w-[220px] shadow-lg">
          <h2 className="text-4xl font-bold">0</h2>
          <h3 className="text-xl mt-2 font-semibold">Failed Task</h3>
        </div>

        <div className="bg-purple-500 text-white rounded-xl p-6 w-[220px] shadow-lg">
          <h2 className="text-4xl font-bold">0</h2>
          <h3 className="text-xl mt-2 font-semibold">Pending Task</h3>
        </div>

      </div>
    </>
  );
}

export default TaskListNumbers;
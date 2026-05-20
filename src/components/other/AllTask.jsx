import React from "react";

const AllTask = () => {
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

        {/* Row 1 */}
        <div className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center">

          <h2 className="w-1/3 text-lg font-semibold text-gray-800">
            Ankush
          </h2>

          <h3 className="w-1/3 text-gray-600">
            Make a UI Design
          </h3>

          <h5 className="mt-2 w-fit rounded-full bg-yellow-500 px-3 py-1 text-sm font-semibold text-white md:mt-0">
            Pending
          </h5>

        </div>

        {/* Row 2 */}
        <div className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center">

          <h2 className="w-1/3 text-lg font-semibold text-gray-800">
            Rahul
          </h2>

          <h3 className="w-1/3 text-gray-600">
            Fix Login Bug
          </h3>

          <h5 className="mt-2 w-fit rounded-full bg-green-500 px-3 py-1 text-sm font-semibold text-white md:mt-0">
            Completed
          </h5>

        </div>

        {/* Row 3 */}
        <div className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center">

          <h2 className="w-1/3 text-lg font-semibold text-gray-800">
            Priya
          </h2>

          <h3 className="w-1/3 text-gray-600">
            Create Dashboard
          </h3>

          <h5 className="mt-2 w-fit rounded-full bg-blue-500 px-3 py-1 text-sm font-semibold text-white md:mt-0">
            In Progress
          </h5>

        </div>

        {/* Row 4 */}
        <div className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center">

          <h2 className="w-1/3 text-lg font-semibold text-gray-800">
            Aman
          </h2>

          <h3 className="w-1/3 text-gray-600">
            API Integration
          </h3>

          <h5 className="mt-2 w-fit rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white md:mt-0">
            Failed
          </h5>

        </div>

        {/* Row 5 */}
        <div className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center">

          <h2 className="w-1/3 text-lg font-semibold text-gray-800">
            Sneha
          </h2>

          <h3 className="w-1/3 text-gray-600">
            Testing Project
          </h3>

          <h5 className="mt-2 w-fit rounded-full bg-purple-500 px-3 py-1 text-sm font-semibold text-white md:mt-0">
            Review
          </h5>

        </div>

      </div>
    </div>
  );
};

export default AllTask;


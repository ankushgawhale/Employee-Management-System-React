import React from "react";

const TaskList = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Task List
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        {/* Card 1 */}
        <div className="rounded-2xl bg-white p-5 shadow-lg transition hover:scale-105 hover:shadow-2xl">

          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
              High
            </span>

            <h4 className="text-sm text-gray-500">
              19 May 2026
            </h4>
          </div>

          <h2 className="mb-3 text-2xl font-bold text-gray-800">
            Make a YouTube Video
          </h2>

          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Beatae, nesciunt? Eveniet consectetur numquam natus quam?
          </p>

        </div>

        {/* Card 2 */}
        <div className="rounded-2xl bg-white p-5 shadow-lg transition hover:scale-105 hover:shadow-2xl">

          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-yellow-500 px-3 py-1 text-sm font-semibold text-white">
              Medium
            </span>

            <h4 className="text-sm text-gray-500">
              20 May 2026
            </h4>
          </div>

          <h2 className="mb-3 text-2xl font-bold text-gray-800">
            Design Dashboard
          </h2>

          <p className="text-gray-600">
            Create a modern dashboard UI using React and Tailwind CSS.
          </p>

        </div>

        {/* Card 3 */}
        <div className="rounded-2xl bg-white p-5 shadow-lg transition hover:scale-105 hover:shadow-2xl">

          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-green-500 px-3 py-1 text-sm font-semibold text-white">
              Low
            </span>

            <h4 className="text-sm text-gray-500">
              21 May 2026
            </h4>
          </div>

          <h2 className="mb-3 text-2xl font-bold text-gray-800">
            Update Profile
          </h2>

          <p className="text-gray-600">
            Add profile image and update employee details section.
          </p>

        </div>

        {/* Card 4 */}
        <div className="rounded-2xl bg-white p-5 shadow-lg transition hover:scale-105 hover:shadow-2xl">

          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-blue-500 px-3 py-1 text-sm font-semibold text-white">
              Important
            </span>

            <h4 className="text-sm text-gray-500">
              22 May 2026
            </h4>
          </div>

          <h2 className="mb-3 text-2xl font-bold text-gray-800">
            Deploy Project
          </h2>

          <p className="text-gray-600">
            Deploy the Employee Management project on Vercel.
          </p>

        </div>

      </div>
    </div>
  );
};

export default TaskList;
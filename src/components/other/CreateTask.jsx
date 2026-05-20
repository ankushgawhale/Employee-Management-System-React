import React from 'react'

const CreateTask = () => {
  return (
    <>
      <div className="mx-auto mt-8 max-w-4xl rounded-2xl bg-white p-8 shadow-xl">

        <h1 className="mb-8 text-3xl font-bold text-gray-800">
          Create New Task
        </h1>

        <form className="grid gap-6 md:grid-cols-2">

          {/* Task Title */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">
              Task Title
            </label>

            <input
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
              type="text"
              placeholder="Employee Name"
              className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">
              Date
            </label>

            <input
              type="date"
              className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-700">
              Category
            </label>

            <input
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
              rows="6"
              placeholder="Enter task details..."
              className="resize-none rounded-lg border border-gray-300 p-3 outline-none transition focus:border-blue-500"
            ></textarea>
          </div>

          {/* Button */}
          <div className="md:col-span-2">
            <button
              className="w-full rounded-lg bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
            >
              Create Task
            </button>
          </div>

        </form>
      </div>
      
    </>
  )
}

export default CreateTask

import React from 'react'

const CompleteTask = ({ data }) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-green-500 px-4 py-1 text-sm font-semibold tracking-wide text-white shadow">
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

      {/* Status Button */}
      <button className="w-full rounded-xl bg-green-500 px-4 py-3 font-semibold text-white transition hover:bg-green-600 active:scale-95">
        Completed Task
      </button>

    </div>
  )
}

export default CompleteTask
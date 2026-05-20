import React from 'react'

function Header() {
  return (
    <div className="flex items-center justify-between bg-blue-600 px-6 py-4 shadow-md">
      
      <h1 className="text-2xl font-bold text-white">
        Hello Ankush
      </h1>

      <button className="rounded-lg bg-white px-4 py-2 font-semibold text-blue-600 transition hover:bg-gray-200">
        Log out
      </button>

    </div>
  )
}

export default Header
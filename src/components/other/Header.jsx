import React , {useState} from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

function Header(props) {
  const userName = props.data ? props.data.firstname : "Admin";

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '');
    props.changeUser('');
  };

  return (
    <div className="flex items-center justify-between bg-blue-600 px-6 py-4 shadow-md">
      <h1 className="text-2xl font-semibold text-white">
        Hello, <span className="font-bold text-yellow-300">{userName}</span> 👋
      </h1>

      <button
        onClick={logOutUser}
        className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white transition duration-200 hover:bg-red-600 active:scale-95 shadow"
      >
        Log out
      </button>
    </div>
  );
}

export default Header
import React,{useRef } from "react";
import { useNavigate } from "react-router-dom";

const ProfileModal = () => {
  const navigate = useNavigate();
  const user = {
    name: localStorage.getItem("name"),
    email: localStorage.getItem("email"),
  };
  const hendleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="absolute right-0 top-15 right-10 bg-slate-100 shadow-lg rounded-md p-4 w-[250px]">
      <p className="font-semibold text-lg">{user?.name}</p>
      <p className="text-gray-600 text-sm mt-1 break-words">{user?.email}</p>
      <button
        onClick={hendleLogout}
        className="bg-red-500 text-white w-full mt-4 py-2 rounded-md cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default ProfileModal;

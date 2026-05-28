import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import ProfileModal from "./ProfileModal";

const Header = () => {
    const [openProfile,setOpenProfile]=useState(false);
  return (
    <div className="fixed top-0 left-0 w-full">
      <div className="flex justify-between items-center px-40 py-5 bg-gray-300 shadow-md">
        <p className="font-bold text-3xl cursor-pointer">
          <span className="text-orange-500">Blac</span>sys
        </p>
        <div className="flex gap-10 font-semibold">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 cursor-pointer"
                : "text-black cursor-pointer"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 cursor-pointer"
                : "text-black cursor-pointer"
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 cursor-pointer"
                : "text-black cursor-pointer"
            }
          >
            Contact
          </NavLink>
        </div>
        <div>
          <FaUser size={22} className="cursor-pointer" onClick={()=>setOpenProfile(!openProfile)} />
          {openProfile && <ProfileModal />}
        </div>
      </div>
    </div>
  );
};

export default Header;

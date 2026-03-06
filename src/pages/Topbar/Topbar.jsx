// src/pages/Topbar/Topbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { MdEmail, MdNotificationsNone, MdLogout } from "react-icons/md";
import { useAuth } from "../../context/AuthContext";

const Topbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="fixed top-0 left-0 w-full h-[70px] md:h-[80px] lg:h-[90px] border-b border-[#e5e5e5d7] bg-white px-[15px] md:px-[20px] lg:px-[35px] z-[1500] flex justify-between items-center">
      {/* Left - Logo */}
      <div className="flex items-center gap-3">
        <div className="h-[48px] md:h-[55px]">
          <img
            src="/assets/logo4.jpg"
            alt="logo"
            className="h-full object-contain"
          />
        </div>
      </div>

      {/* Right - Profile & Icons */}
      <div className="flex items-center gap-[10px] md:gap-[14px] lg:gap-[18px]">
        <MdEmail className="text-[18px] md:text-[20px] cursor-pointer text-[#4a4a4a] hover:text-[#5b6cff] transition-colors" />

        {/* Notification Icon with Dot */}
        <div className="relative cursor-pointer">
          <MdNotificationsNone className="text-[18px] md:text-[20px] text-[#4a4a4a] hover:text-[#5b6cff] transition-colors" />
          <span className="absolute -top-0.5 -right-0.5 w-[7px] h-[7px] bg-red-500 rounded-full"></span>
        </div>

        {/* Logout Chip */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 ml-1 md:ml-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-full font-medium text-sm transition-all duration-300 border border-red-200 cursor-pointer"
        >
          <MdLogout className="text-[18px]" />
          <span className="hidden sm:block">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Topbar;

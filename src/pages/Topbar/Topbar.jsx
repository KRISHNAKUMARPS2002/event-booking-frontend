// ssrc/pages/Topbar/Topbar.jsx
import React from "react";
import { IoSearch } from "react-icons/io5";
import { MdEmail, MdNotificationsNone } from "react-icons/md";

const Topbar = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-[70px] md:h-[80px] lg:h-[90px] border-b border-[#e5e5e5d7] bg-white px-[15px] md:px-[20px] lg:px-[35px] z-[1500] flex justify-between md:grid md:grid-cols-[1fr_auto_1fr] items-center">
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

      {/* Center - Search (Hidden on Mobile) */}
      <div className="hidden md:flex items-center bg-[#f2f3f7] px-[14px] py-[8px] rounded-[8px] w-[200px] lg:w-[260px] justify-self-center">
        <IoSearch className="text-[18px] text-[#6a6a6a]" />
        <input
          type="text"
          placeholder="Search"
          className="border-none outline-none bg-transparent w-full ml-[8px] text-sm text-gray-700"
        />
      </div>

      {/* Right - Profile & Icons */}
      <div className="flex items-center justify-self-end gap-[10px] md:gap-[14px] lg:gap-[18px]">
        <MdEmail className="text-[18px] md:text-[20px] cursor-pointer text-[#4a4a4a] hover:text-blue-500 transition-colors" />

        {/* Notification Icon with Dot */}
        <div className="relative cursor-pointer">
          <MdNotificationsNone className="text-[18px] md:text-[20px] text-[#4a4a4a] hover:text-blue-500 transition-colors" />
          <span className="absolute -top-0.5 -right-0.5 w-[7px] h-[7px] bg-red-500 rounded-full"></span>
        </div>

        {/* Profile Info */}
        <div className="flex items-center gap-[6px] md:gap-[10px] ml-1 md:ml-2 cursor-pointer">
          <img
            src="/assets/gowtham.jpg"
            alt="Profile"
            className="w-[34px] h-[34px] md:w-[38px] md:h-[38px] rounded-full object-cover"
          />
          <div className="hidden sm:block text-left">
            <p className="text-[0.9rem] font-semibold text-black leading-tight">
              Full Name
            </p>
            <p className="text-[0.75rem] text-[#888] leading-tight">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;

// src/pages/AdminSidebar/AdminSidebar.jsx
import React from "react";
import {
  FaHome,
  FaTicketAlt,
  FaHotel,
  FaUsers,
  FaChartBar,
  FaWallet,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { path: "/adminlandingpage", label: "Dashboard", icon: <FaHome /> },
    { path: "/admin/events", label: "Events", icon: <FaTicketAlt /> },
    { path: "/admin/hotels", label: "Hotels", icon: <FaHotel /> },
    { path: "/admin/tracksales", label: "Track Sales", icon: <FaChartBar /> },
    { path: "/admin/users", label: "Manage Users", icon: <FaUsers /> },
    { path: "/admin/payments", label: "Payments", icon: <FaWallet /> },
  ];

  return (
    <>
      {/* SVG Gradient Definition */}
      <svg
        width="0"
        height="0"
        className="absolute w-0 h-0 pointer-events-none -z-10"
      >
        <defs>
          <linearGradient
            id="icon-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop stopColor="#3b82f6" offset="0%" />
            <stop stopColor="#a855f7" offset="100%" />
          </linearGradient>
        </defs>
      </svg>

      {/* Navigation Container */}
      <aside
        className={`
          bg-white z-[100] transition-all duration-300 ease-in-out
          
          /* --- MOBILE BOTTOM NAVIGATION --- */
          fixed bottom-0 left-0 w-full h-[65px] border-r border-[#e5e5e5d7] flex flex-row items-center justify-around px-2 pb-safe
          
          /* --- DESKTOP SIDEBAR NAVIGATION --- */
          lg:top-[80px] md:bottom-0 md:w-[200px] lg:w-[220px] xl:w-[240px] md:h-auto md:border-r md:flex-col md:justify-start md:px-0 md:py-2 md:overflow-y-auto
        `}
      >
        <ul className="flex flex-row md:flex-col w-full h-full md:h-auto items-center md:items-stretch justify-around md:justify-start m-0 p-0">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <li
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col md:flex-row items-center md:justify-between px-2 md:px-6 py-2 md:py-4 cursor-pointer transition-colors duration-200 w-full
                  ${
                    isActive
                      ? "md:bg-[#efefef] text-black"
                      : "text-gray-500 md:text-gray-700 hover:bg-gray-50"
                  }
                `}
              >
                {/* Desktop Text */}
                <span
                  className={`hidden md:block text-[16px] ${isActive ? "font-semibold" : ""}`}
                >
                  {item.label}
                </span>

                {/* Icon (Gradient fill) */}
                <div
                  className={`text-[20px] md:text-[22px] flex items-center justify-center mb-1 md:mb-0 transition-transform ${
                    isActive
                      ? "[&_svg]:fill-[url(#icon-gradient)] scale-110 md:scale-100"
                      : "[&_svg]:fill-[url(#icon-gradient)] scale-110 md:scale-100"
                  }`}
                >
                  {item.icon}
                </div>

                {/* Mobile Text (Tiny label under icon) */}
                <span
                  className={`md:hidden text-[10px] leading-none ${isActive ? "font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500" : ""}`}
                >
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}

export default AdminSidebar;

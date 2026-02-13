// src/Components/AdminLandingPage/DashboardCard.jsx
import React from "react";
import { RiTicket2Line } from "react-icons/ri";
import { FiTrendingUp } from "react-icons/fi";
import { FaHome } from "react-icons/fa";

function DashboardCards() {
  return (
    <div className="w-full">
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 px-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#5cb1f8] to-[#c778f6] flex items-center justify-center shadow-md">
            <FaHome className="text-white text-[20px]" />
          </div>
          <h2 className="text-[22px] font-bold text-gray-900 leading-none">
            Dashboard
          </h2>
        </div>
        <div className="text-[13px] font-bold text-gray-900">
          Aug 01 - Aug 07
        </div>
      </div>

      {/* --- CARDS GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CARD 1 - Tickets Sold */}
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#fa709a] to-[#5ab1f7] text-white p-6 h-[200px] flex flex-col justify-between shadow-lg">
          {/* Decorative Circles */}
          <div className="absolute top-[-20%] right-[-10%] w-[160px] h-[160px] rounded-full border border-white/20 bg-white/5 pointer-events-none"></div>
          <div className="absolute bottom-[-30%] right-[15%] w-[200px] h-[200px] rounded-full border border-white/20 pointer-events-none"></div>

          <div className="z-10 relative">
            <p className="text-[15px] font-medium opacity-90">Tickets Sold</p>
            <div className="flex items-center gap-3 mt-1">
              <RiTicket2Line className="text-[28px] opacity-90" />
              <h3 className="text-[34px] font-bold tracking-wide">12,354</h3>
            </div>
          </div>

          {/* Mini Bar Chart */}
          <div className="z-10 relative w-full">
            <div className="flex items-end gap-[10px] h-[45px]">
              <div className="w-[18px] bg-white rounded-t-sm h-full"></div>
              <div className="w-[18px] bg-white rounded-t-sm h-[40%]"></div>
              <div className="w-[18px] bg-white rounded-t-sm h-[40%]"></div>
              <div className="w-[18px] bg-white rounded-t-sm h-[20%]"></div>
              <div className="w-[18px] bg-white rounded-t-sm h-[35%]"></div>
              <div className="w-[18px] bg-white rounded-t-sm h-[70%]"></div>
              <div className="w-[18px] bg-white rounded-t-sm h-[85%]"></div>
            </div>
            {/* Chart Baseline */}
            <div className="w-full h-[2px] bg-white/40 mt-[2px]"></div>

            <div className="flex justify-between items-center text-[12px] font-medium opacity-90 mt-2">
              <span>24,321 Tickets Left</span>
              <span>Aug 01 - Aug 07</span>
            </div>
          </div>
        </div>

        {/* CARD 2 - Revenue */}
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#5cb1f8] to-[#c778f6] text-white p-6 h-[200px] flex flex-col justify-between shadow-lg">
          {/* Decorative Circles */}
          <div className="absolute top-[-10%] right-[-10%] w-[200px] h-[200px] rounded-full bg-white/10 pointer-events-none"></div>
          <div className="absolute bottom-[-35%] right-[15%] w-[180px] h-[180px] rounded-full border border-white/20 pointer-events-none"></div>

          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-[15px] font-medium opacity-90">Revenue</p>
              <h3 className="text-[34px] font-bold tracking-wide mt-1">
                $40,500.00
              </h3>
            </div>
            <FiTrendingUp className="text-[32px] opacity-90 mt-1" />
          </div>

          <div className="flex justify-between items-center text-[12px] font-medium opacity-90 z-10 relative mt-auto">
            <span>10% increased</span>
            <span>Aug 01 - Aug 07</span>
          </div>
        </div>

        {/* CARD 3 - Today's Sale */}
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#f7827b] to-[#f54ea2] text-white p-6 h-[200px] flex flex-col justify-center shadow-lg">
          {/* Decorative Circles */}
          <div className="absolute top-[10%] right-[-15%] w-[200px] h-[200px] rounded-full bg-white/10 backdrop-blur-sm pointer-events-none"></div>
          <div className="absolute bottom-[-40%] right-[15%] w-[160px] h-[160px] rounded-full border border-white/20 pointer-events-none"></div>

          <div className="z-10 relative flex flex-col items-start pt-2">
            <p className="text-[15px] font-medium opacity-90">Today's Sale</p>
            <h3 className="text-[38px] font-bold tracking-wide mt-1">12,354</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardCards;

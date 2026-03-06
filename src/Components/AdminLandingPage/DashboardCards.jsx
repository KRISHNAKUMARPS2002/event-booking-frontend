// src/Components/AdminLandingPage/DashboardCard.jsx
import React from "react";
import { RiTicket2Line } from "react-icons/ri";
import { FiTrendingUp } from "react-icons/fi";
import { FaHome } from "react-icons/fa";

function DashboardCards({ cardsData }) {
  // Add commas to numbers
  const formatNum = (num) => new Intl.NumberFormat().format(num || 0);

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 px-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#5cb1f8] to-[#c778f6] flex items-center justify-center shadow-md">
            <FaHome className="text-white text-[20px]" />
          </div>
          <h2 className="text-[22px] font-bold text-gray-900 leading-none">
            Dashboard
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CARD 1 - Tickets Sold */}
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#fa709a] to-[#5ab1f7] text-white p-6 h-[200px] flex flex-col justify-between shadow-lg">
          <div className="z-10 relative">
            <p className="text-[15px] font-medium opacity-90">
              Total Tickets Sold
            </p>
            <div className="flex items-center gap-3 mt-1">
              <RiTicket2Line className="text-[28px] opacity-90" />
              <h3 className="text-[34px] font-bold tracking-wide">
                {formatNum(cardsData.ticketsSold)}
              </h3>
            </div>
          </div>
          <div className="z-10 relative mt-auto">
            <div className="flex justify-between items-center text-[13px] font-medium opacity-90">
              <span>
                {formatNum(cardsData.ticketsLeft)} Tickets Left Available
              </span>
            </div>
          </div>
        </div>

        {/* CARD 2 - Revenue */}
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#5cb1f8] to-[#c778f6] text-white p-6 h-[200px] flex flex-col justify-between shadow-lg">
          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-[15px] font-medium opacity-90">
                Total Revenue
              </p>
              <h3 className="text-[34px] font-bold tracking-wide mt-1">
                ₹{formatNum(cardsData.totalRevenue)}
              </h3>
            </div>
            <FiTrendingUp className="text-[32px] opacity-90 mt-1" />
          </div>
          <div className="flex justify-between items-center text-[12px] font-medium opacity-90 z-10 relative mt-auto">
            <span>Overall Earnings</span>
          </div>
        </div>

        {/* CARD 3 - Today's Sale */}
        <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-r from-[#f7827b] to-[#f54ea2] text-white p-6 h-[200px] flex flex-col justify-center shadow-lg">
          <div className="z-10 relative flex flex-col items-start pt-2">
            <p className="text-[15px] font-medium opacity-90">
              Today's Sales (Tickets)
            </p>
            <h3 className="text-[38px] font-bold tracking-wide mt-1">
              {formatNum(cardsData.todaysSale)}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardCards;

// src/Components/AdminLandingPage/AdminLandingPage.jsx
import React, { useState } from "react";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";

import DashboardCards from "../AdminLandingPage/DashboardCards";
import MonthlySalesChart from "../AdminLandingPage/MonthlySalesChart";
import TotalTicketsChart from "../AdminLandingPage/TotalTicketsChart";
import RecentTicketsTable from "../AdminLandingPage/RecentTicketsTable";

function AdminLandingPage() {
  // Mobile sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex w-full min-h-screen bg-[#f5f7fb]">
      <AdminSidebar isOpen={sidebarOpen} />
      <Topbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content Wrapper */}
      <div className="flex-1 w-full bg-[#f5f7fb] pt-[80px] md:pt-[100px] ml-0 md:ml-[200px] lg:ml-[220px] xl:ml-[240px] px-3 sm:px-4 md:px-8 pb-10 transition-all duration-300">
        {/* 1. Dashboard Cards (REMOVED WHITE BOX - Now sits directly on gray BG!) */}
        <div className="mb-[35px] mt-5 w-full">
          <DashboardCards />
        </div>

        {/* 2. Charts (Usually kept in a white box so the chart grids are readable) */}
        <div className="bg-white p-[15px] sm:p-[18px] md:p-[25px] rounded-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.06)] mb-[35px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[2fr_1fr] gap-[20px] md:gap-[25px]">
            <MonthlySalesChart />
            <TotalTicketsChart />
          </div>
        </div>

        {/* 3. Recent Tickets Table (Usually kept in a white box so table lines are readable) */}
        <div className="bg-white p-[15px] sm:p-[18px] md:p-[25px] rounded-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.06)] mb-[35px]">
          <RecentTicketsTable />
        </div>
      </div>
    </div>
  );
}

export default AdminLandingPage;

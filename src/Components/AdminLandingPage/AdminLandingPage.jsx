// src/Components/AdminLandingPage/AdminLandingPage.jsx
import React, { useState, useEffect } from "react";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";

import DashboardCards from "../AdminLandingPage/DashboardCards";
import MonthlySalesChart from "../AdminLandingPage/MonthlySalesChart";
import TotalTicketsChart from "../AdminLandingPage/TotalTicketsChart";
import RecentTicketsTable from "../AdminLandingPage/RecentTicketsTable";

function AdminLandingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const response = await fetch(`${apiUrl}/api/admin/dashboard`);
        const result = await response.json();

        if (result.success) {
          setDashboardData(result.data);
        }
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading || !dashboardData) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#f5f7fb]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5b6cff]"></div>
      </div>
    );
  }

  return (
    <div className="flex w-full min-h-screen bg-[#f5f7fb]">
      <AdminSidebar isOpen={sidebarOpen} />
      <Topbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 w-full bg-[#f5f7fb] pt-[80px] md:pt-[100px] ml-0 md:ml-[200px] lg:ml-[220px] xl:ml-[240px] px-3 sm:px-4 md:px-8 pb-10 transition-all duration-300">
        <div className="mb-[35px] mt-5 w-full">
          <DashboardCards cardsData={dashboardData.cards} />
        </div>

        <div className="bg-white p-[15px] sm:p-[18px] md:p-[25px] rounded-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.06)] mb-[35px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[2fr_1fr] gap-[20px] md:gap-[25px]">
            <MonthlySalesChart monthlyData={dashboardData.monthlySales} />
            <TotalTicketsChart chartData={dashboardData.chartData} />
          </div>
        </div>

        <div className="bg-white p-[15px] sm:p-[18px] md:p-[25px] rounded-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.06)] mb-[35px]">
          <RecentTicketsTable tickets={dashboardData.recentTickets} />
        </div>
      </div>
    </div>
  );
}

export default AdminLandingPage;

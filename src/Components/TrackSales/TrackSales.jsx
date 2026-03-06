// src/Components/TrackSales/TrackSales.jsx
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { FiTrendingUp } from "react-icons/fi";
import { BsBarChartFill } from "react-icons/bs";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import Topbar from "../../pages/Topbar/Topbar";

// 1. Stat Card Component
const StatCard = ({ title, value, trend, icon: Icon }) => (
  <div className="bg-white rounded-[22px] p-6 border border-[#eaeaea] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg transition-shadow duration-300">
    <div className="flex justify-between items-start mb-2">
      <p className="text-sm font-medium text-gray-500">{title}</p>
      {Icon && (
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <Icon />
        </div>
      )}
    </div>
    <h2 className="text-3xl font-bold text-gray-800 mb-2">{value}</h2>
    <div className="flex items-center gap-2 text-sm font-medium text-emerald-500">
      <FiTrendingUp />
      <span>{trend} compared to last month</span>
    </div>
  </div>
);

function TrackSales() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const response = await fetch(`${apiUrl}/api/admin/dashboard`);
        const result = await response.json();

        if (result.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch track sales data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSalesData();
  }, []);

  if (loading || !data) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5b6cff]"></div>
      </div>
    );
  }

  // Formatting helper
  const formatNum = (num) => new Intl.NumberFormat().format(num || 0);

  // Extract variables
  const { cards, trackSales } = data;
  const lineData = trackSales.salesOverTime;
  const pieData = trackSales.ticketsBySeatType;
  const barData = trackSales.top5Events;

  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* Topbar & Sidebar */}
      <div className="fixed top-0 left-0 w-full z-20">
        <Topbar />
      </div>
      <div className="hidden lg:block fixed top-[90px] left-0 w-[240px] h-[calc(100vh-90px)] z-15">
        <AdminSidebar />
      </div>

      {/* Main Content Area */}
      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12 transition-all duration-300">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3c6ff7] to-[#b84ef1] flex items-center justify-center shadow-lg shadow-blue-200">
              <BsBarChartFill className="text-white text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Track Sales</h2>
          </div>
          <span className="text-sm font-semibold text-gray-500 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
            Overall Data
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Revenue"
            value={`₹${formatNum(cards.totalRevenue)}`}
            trend="Live"
          />
          <StatCard
            title="Tickets Sold"
            value={formatNum(cards.ticketsSold)}
            trend="Live"
          />
          <StatCard
            title="Active Events"
            value={formatNum(cards.activeEvents)}
            trend="Live"
          />
        </div>

        {/* Line Chart Section */}
        <div className="bg-white rounded-[22px] p-6 sm:p-8 border border-[#eaeaea] shadow-sm mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">
            Sales Over Time (Revenue)
          </h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f0f0f0"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 12 }}
                  tickFormatter={(value) =>
                    `₹${value >= 1000 ? value / 1000 + "k" : value}`
                  }
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  }}
                  cursor={{
                    stroke: "#3b82f6",
                    strokeWidth: 1,
                    strokeDasharray: "4 4",
                  }}
                  formatter={(value) => [`₹${formatNum(value)}`, "Revenue"]}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{
                    r: 3,
                    fill: "#3b82f6",
                    strokeWidth: 2,
                    stroke: "#fff",
                  }}
                  activeDot={{
                    r: 6,
                    fill: "#3b82f6",
                    stroke: "#fff",
                    strokeWidth: 3,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Split Grid (Pie + Bar) */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Pie Chart Card */}
          <div className="bg-white rounded-[22px] p-6 sm:p-8 border border-[#eaeaea] shadow-sm flex flex-col justify-center">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800">
                Tickets Sold by Type
              </h3>
            </div>

            {pieData && pieData.length > 0 ? (
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="w-[180px] h-[180px] relative shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 w-full space-y-4">
                  {pieData.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        ></span>
                        <span className="text-sm font-medium text-gray-600">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-gray-800">
                        {item.percentage.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-center">
                No ticket data available.
              </p>
            )}
          </div>

          {/* Bar Chart Card */}
          <div className="bg-white rounded-[22px] p-6 sm:p-8 border border-[#eaeaea] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800">
                Top 5 Events (Tickets Sold)
              </h3>
            </div>

            {barData && barData.length > 0 ? (
              <div className="w-full h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={barData}
                    barSize={12}
                    barGap={20}
                    margin={{ left: 20 }}
                  >
                    <XAxis type="number" hide />
                    <YAxis
                      dataKey="name"
                      type="category"
                      axisLine={false}
                      tickLine={false}
                      width={120}
                      tick={{ fill: "#374151", fontSize: 12, fontWeight: 500 }}
                    />
                    <Tooltip
                      cursor={{ fill: "transparent" }}
                      contentStyle={{
                        borderRadius: "8px",
                        border: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Bar
                      dataKey="value"
                      fill="#3b82f6"
                      radius={[0, 4, 4, 0]}
                      background={{ fill: "#f3f4f6", radius: [0, 4, 4, 0] }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-gray-500 text-center flex items-center justify-center h-full">
                No event sales yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackSales;

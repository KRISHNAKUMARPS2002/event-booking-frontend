// src/Components/ManageUsers/ManageUsers.jsx
import React, { useState } from "react";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import {
  FiFilter,
  FiRotateCw,
  FiTrendingUp,
  FiChevronDown,
} from "react-icons/fi";
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaBan,
  FaEnvelope,
} from "react-icons/fa";

// --- MOCK DATA ---
const initialUsers = [
  {
    id: 1,
    img: "/assets/gowtham.jpg",
    name: "Example",
    email: "example@mail.com",
    date: "Aug 05, 09:28",
    status: "Active",
  },
  {
    id: 2,
    img: "/assets/gowtham.jpg",
    name: "Example",
    email: "example@mail.com",
    date: "Aug 05, 09:20",
    status: "Active",
  },
  {
    id: 3,
    img: "/assets/gowtham.jpg",
    name: "Example",
    email: "example@mail.com",
    date: "Aug 05, 09:15",
    status: "Active",
  },
  {
    id: 4,
    img: "/assets/gowtham.jpg",
    name: "Example",
    email: "example@mail.com",
    date: "Aug 05, 08:10",
    status: "Active",
  },
];

// --- STAT CARD COMPONENT ---
const StatCard = ({ label, value, icon: Icon, gradient }) => (
  <div className="bg-white rounded-[20px] p-6 border border-[#eaeaea] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between h-[160px]">
    <div className="flex justify-between items-start">
      <span className="text-sm text-gray-500 font-medium">{label}</span>
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg shadow-lg ${gradient}`}
      >
        <Icon />
      </div>
    </div>

    <div>
      <div className="flex items-baseline gap-2">
        <h2 className="text-3xl font-bold text-gray-900">{value}</h2>
        <span className="text-lg text-gray-900">Users</span>
      </div>
      <div className="flex items-center gap-2 mt-2 text-sm text-[#00c67a] font-medium">
        <FiTrendingUp />
        <span>18.5% compared to last month</span>
      </div>
    </div>
  </div>
);

const ManageUsers = () => {
  const [users, setUsers] = useState(initialUsers);
  const [filters, setFilters] = useState({ date: "", type: "", status: "" });

  const resetFilters = () => {
    setFilters({ date: "", type: "", status: "" });
  };

  return (
    <div className="min-h-screen w-full bg-[#f6f7fb]">
      {/* Topbar & Sidebar */}
      <div className="fixed top-0 left-0 w-full z-20">
        <Topbar />
      </div>
      <div className="hidden lg:block fixed top-[90px] left-0 w-[240px] h-[calc(100vh-90px)] z-15">
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12 transition-all duration-300">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#4AA6F4] to-[#D75BF6] flex items-center justify-center shadow-lg shadow-purple-200">
              <FaUsers className="text-white text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Manage Users</h2>
          </div>
          <span className="text-sm font-medium text-gray-500">
            Aug 01 - Aug 07
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            label="Total Users"
            value="170,000"
            icon={FaUsers}
            gradient="bg-gradient-to-br from-[#4AA6F4] to-[#D75BF6]"
          />
          <StatCard
            label="Active Users"
            value="140,000"
            icon={FaUserCheck}
            gradient="bg-gradient-to-br from-[#4AA6F4] to-[#806bf9]"
          />
          <StatCard
            label="Inactive Users"
            value="20,000"
            icon={FaUserTimes}
            gradient="bg-gradient-to-br from-[#FF9AD0] to-[#FF5C97]"
          />
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col xl:flex-row gap-4 mb-8 items-center justify-between">
          <div className="flex flex-col md:flex-row gap-4 w-full xl:w-auto">
            {/* Filter Label Button */}
            <button className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-600 font-medium shadow-sm hover:bg-gray-50 transition-colors min-w-[140px]">
              <FiFilter className="text-lg" /> Filter By
            </button>

            {/* Joined Filter Group (The Pill) */}
            <div className="flex flex-col sm:flex-row w-full md:w-auto bg-white border border-gray-200 rounded-xl shadow-sm divide-y sm:divide-y-0 sm:divide-x divide-gray-200 overflow-hidden">
              <div className="relative group min-w-[160px]">
                <select
                  className="w-full appearance-none bg-transparent py-3.5 pl-5 pr-10 text-sm text-gray-600 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                  value={filters.date}
                  onChange={(e) =>
                    setFilters({ ...filters, date: e.target.value })
                  }
                >
                  <option value="">14 Feb 2019</option>
                  <option value="2024">2024</option>
                </select>
                <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative group min-w-[160px]">
                <select
                  className="w-full appearance-none bg-transparent py-3.5 pl-5 pr-10 text-sm text-gray-600 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                  value={filters.type}
                  onChange={(e) =>
                    setFilters({ ...filters, type: e.target.value })
                  }
                >
                  <option value="">Types of User</option>
                  <option value="admin">Admin</option>
                  <option value="guest">Guest</option>
                </select>
                <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative group min-w-[160px]">
                <select
                  className="w-full appearance-none bg-transparent py-3.5 pl-5 pr-10 text-sm text-gray-600 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option value="">Status</option>
                  <option value="active">Active</option>
                  <option value="blocked">Blocked</option>
                </select>
                <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={resetFilters}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-red-100 text-red-500 rounded-xl font-medium shadow-sm hover:bg-red-50 transition-colors w-full xl:w-auto"
          >
            <FiRotateCw /> Reset Filter
          </button>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-[20px] shadow-[0_2px_15px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="py-5 px-6 text-left text-sm font-semibold text-gray-500 uppercase tracking-wider w-[100px]">
                    User
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Date and Time
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50/80 transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <img
                        src={user.img}
                        alt={user.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 shadow-sm"
                      />
                    </td>
                    <td className="py-4 px-6 text-sm font-medium text-gray-800">
                      {user.name}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {user.email}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {user.date}
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-600 border border-green-100">
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-6">
                        <button className="flex flex-col items-center gap-1 group/btn">
                          <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500 group-hover/btn:bg-red-100 transition-colors">
                            <FaBan size={14} />
                          </div>
                          <span className="text-[10px] font-medium text-red-400">
                            Block
                          </span>
                        </button>
                        <button className="flex flex-col items-center gap-1 group/btn">
                          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 group-hover/btn:bg-blue-100 transition-colors">
                            <FaEnvelope size={14} />
                          </div>
                          <span className="text-[10px] font-medium text-blue-400">
                            Email
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Placeholder (Visual Only) */}
          <div className="py-4 px-6 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500">
            <span>Showing 1-4 of 120 users</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-lg hover:bg-gray-100">
                Prev
              </button>
              <button className="px-3 py-1 rounded-lg bg-[#ff5c97] text-white shadow-md">
                1
              </button>
              <button className="px-3 py-1 rounded-lg hover:bg-gray-100">
                2
              </button>
              <button className="px-3 py-1 rounded-lg hover:bg-gray-100">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;

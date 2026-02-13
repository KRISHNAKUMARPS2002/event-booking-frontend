// src/Components/Payments/Payments.jsx
import React, { useState, useMemo } from "react";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import {
  FiFilter,
  FiRotateCw,
  FiCreditCard,
  FiChevronDown,
} from "react-icons/fi";

// --- MOCK DATA ---
const originalPayments = [
  {
    id: "00001",
    name: "Christine Brooks",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "200.00",
    status: "Completed",
  },
  {
    id: "00002",
    name: "Rosie Pearson",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "140.00",
    status: "Failed",
  },
  {
    id: "00003",
    name: "Darrell Caldwell",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "500.00",
    status: "Processing",
  },
  {
    id: "00004",
    name: "Gilbert Johnston",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "230.00",
    status: "Completed",
  },
  {
    id: "00005",
    name: "Alan Cain",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "240.00",
    status: "Completed",
  },
  {
    id: "00006",
    name: "Alfred Murray",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "1000.00",
    status: "Completed",
  },
  {
    id: "00007",
    name: "Gilbert Johnston",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "230.00",
    status: "Completed",
  },
  {
    id: "00008",
    name: "Gilbert Johnston",
    email: "example@mail.com",
    date: "14 Feb 2019",
    payment: "230.00",
    status: "Completed",
  },
];

// --- STATUS BADGE COMPONENT ---
const StatusBadge = ({ status }) => {
  const styles = {
    Completed: "bg-[#8b5cf6]", // Purple
    Failed: "bg-[#f87171]", // Red
    Processing: "bg-[#818cf8]", // Indigo/Blueish (Matching screenshot)
  };

  return (
    <span
      className={`${styles[status] || "bg-gray-400"} text-white text-xs font-medium px-4 py-1.5 rounded-[6px] inline-block min-w-[90px] text-center`}
    >
      {status}
    </span>
  );
};

const Payments = () => {
  // FILTER STATE
  const [filters, setFilters] = useState({
    date: "",
    method: "",
    amount: "",
    status: "",
  });

  // APPLY FILTERS
  const filteredPayments = useMemo(() => {
    return originalPayments.filter((p) => {
      const byDate = filters.date ? p.date === filters.date : true;
      const byStatus = filters.status ? p.status === filters.status : true;
      return byDate && byStatus;
    });
  }, [filters]);

  // RESET FILTERS
  const resetFilters = () => {
    setFilters({ date: "", method: "", amount: "", status: "" });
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
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#c084fc] to-[#a855f7] flex items-center justify-center shadow-lg shadow-purple-200">
              <FiCreditCard className="text-white text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Payments</h2>
          </div>
          <span className="text-sm font-medium text-gray-500">
            Aug 01 - Aug 07
          </span>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col xl:flex-row gap-4 mb-8 items-center justify-between bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex flex-col md:flex-row w-full items-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {/* Filter Label */}
            <div className="flex items-center gap-3 px-6 py-3 w-full md:w-auto">
              <FiFilter className="text-lg text-gray-500" />
              <span className="font-medium text-gray-700 whitespace-nowrap">
                Filter By
              </span>
            </div>

            {/* Date Dropdown */}
            <div className="relative w-full md:w-auto">
              <select
                className="w-full md:w-[160px] appearance-none bg-transparent py-3 px-6 text-sm font-semibold text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                value={filters.date}
                onChange={(e) =>
                  setFilters({ ...filters, date: e.target.value })
                }
              >
                <option value="">Date</option>
                <option value="14 Feb 2019">14 Feb 2019</option>
              </select>
              <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* Payment Method Dropdown */}
            <div className="relative w-full md:w-auto">
              <select
                className="w-full md:w-[180px] appearance-none bg-transparent py-3 px-6 text-sm font-semibold text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                value={filters.method}
                onChange={(e) =>
                  setFilters({ ...filters, method: e.target.value })
                }
              >
                <option value="">Payment Method</option>
                <option value="Card">Card</option>
                <option value="UPI">UPI</option>
              </select>
              <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* Status Dropdown */}
            <div className="relative w-full md:w-auto">
              <select
                className="w-full md:w-[140px] appearance-none bg-transparent py-3 px-6 text-sm font-semibold text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                value={filters.status}
                onChange={(e) =>
                  setFilters({ ...filters, status: e.target.value })
                }
              >
                <option value="">Status</option>
                <option value="Completed">Completed</option>
                <option value="Processing">Processing</option>
                <option value="Failed">Failed</option>
              </select>
              <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={resetFilters}
            className="flex items-center justify-center gap-2 px-6 py-3 text-[#ff4b4b] font-medium hover:bg-red-50 rounded-xl transition-colors w-full xl:w-auto whitespace-nowrap"
          >
            <FiRotateCw /> Reset Filter
          </button>
        </div>

        {/* Payments Table */}
        <div className="bg-white rounded-[20px] shadow-[0_2px_15px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="py-5 px-6 text-left text-sm font-bold text-gray-400 uppercase tracking-wider w-[100px]">
                    Id
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-bold text-gray-400 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-bold text-gray-400 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-bold text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-bold text-gray-400 uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="py-5 px-6 text-left text-sm font-bold text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredPayments.map((p, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-5 px-6 text-sm font-semibold text-gray-700">
                      {p.id}
                    </td>
                    <td className="py-5 px-6 text-sm text-gray-600">
                      {p.name}
                    </td>
                    <td className="py-5 px-6 text-sm text-gray-600">
                      {p.email}
                    </td>
                    <td className="py-5 px-6 text-sm text-gray-600">
                      {p.date}
                    </td>
                    <td className="py-5 px-6 text-sm text-gray-600">
                      {p.payment}
                    </td>
                    <td className="py-5 px-6">
                      <StatusBadge status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;

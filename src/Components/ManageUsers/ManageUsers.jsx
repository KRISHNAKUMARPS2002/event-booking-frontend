// src/Components/ManageUsers/ManageUsers.jsx
import React, { useState, useEffect } from "react";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import {
  FiFilter,
  FiRotateCw,
  FiTrendingUp,
  FiChevronDown,
  FiX,
} from "react-icons/fi";
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaBan,
  FaEnvelope,
  FaCheckCircle,
} from "react-icons/fa";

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
    </div>
  </div>
);

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  // Filtering
  const [filters, setFilters] = useState({ role: "", status: "" });

  // Email Modal State
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [selectedUserEmail, setSelectedUserEmail] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // --- FETCH USERS ---
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/admin/users`);
      const result = await res.json();
      if (result.success) {
        setUsers(result.data);
        setStats(result.stats);
      }
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- TOGGLE USER STATUS (BLOCK/UNBLOCK) ---
  const handleToggleStatus = async (userId) => {
    try {
      const res = await fetch(
        `${API_URL}/api/admin/users/${userId}/toggle-status`,
        { method: "PUT" },
      );
      const result = await res.json();

      if (result.success) {
        setUsers(
          users.map((u) =>
            u.id === userId ? { ...u, status: result.newStatus } : u,
          ),
        );

        setStats((prevStats) => {
          const isNowBlocked = result.newStatus === "blocked";
          return {
            ...prevStats,
            activeUsers: isNowBlocked
              ? prevStats.activeUsers - 1
              : prevStats.activeUsers + 1,
            inactiveUsers: isNowBlocked
              ? prevStats.inactiveUsers + 1
              : prevStats.inactiveUsers - 1,
          };
        });

        alert(result.message);
      }
    } catch (error) {
      console.error("Failed to toggle status", error);
    }
  };

  // --- SEND EMAIL ---
  const openEmailModal = (email) => {
    setSelectedUserEmail(email);
    setEmailSubject("");
    setEmailMessage("");
    setIsEmailModalOpen(true);
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    setSendingEmail(true);

    try {
      const res = await fetch(`${API_URL}/api/admin/users/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: selectedUserEmail,
          subject: emailSubject,
          message: emailMessage,
        }),
      });

      const result = await res.json();
      if (result.success) {
        alert("Email sent successfully!");
        setIsEmailModalOpen(false);
      } else {
        alert("Failed to send email: " + result.message);
      }
    } catch (error) {
      console.error("Send email error:", error);
      alert("Failed to send email due to server error.");
    } finally {
      setSendingEmail(false);
    }
  };

  // --- FILTERING LOGIC ---
  const filteredUsers = users.filter((user) => {
    const matchRole = filters.role ? user.role === filters.role : true;
    const matchStatus = filters.status ? user.status === filters.status : true;
    return matchRole && matchStatus;
  });

  const resetFilters = () => setFilters({ role: "", status: "" });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#f6f7fb]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5b6cff]"></div>
      </div>
    );
  }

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
      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12 transition-all duration-300 relative">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#4AA6F4] to-[#D75BF6] flex items-center justify-center shadow-lg shadow-purple-200">
              <FaUsers className="text-white text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Manage Users</h2>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            label="Total Users"
            value={stats.totalUsers}
            icon={FaUsers}
            gradient="bg-gradient-to-br from-[#4AA6F4] to-[#D75BF6]"
          />
          <StatCard
            label="Active Users"
            value={stats.activeUsers}
            icon={FaUserCheck}
            gradient="bg-gradient-to-br from-[#4AA6F4] to-[#806bf9]"
          />
          <StatCard
            label="Blocked Users"
            value={stats.inactiveUsers}
            icon={FaUserTimes}
            gradient="bg-gradient-to-br from-[#FF9AD0] to-[#FF5C97]"
          />
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col xl:flex-row gap-4 mb-8 items-center justify-between">
          <div className="flex flex-col md:flex-row gap-4 w-full xl:w-auto">
            <button className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-600 font-medium shadow-sm min-w-[140px]">
              <FiFilter className="text-lg" /> Filter By
            </button>

            <div className="flex flex-col sm:flex-row w-full md:w-auto bg-white border border-gray-200 rounded-xl shadow-sm divide-y sm:divide-y-0 sm:divide-x divide-gray-200 overflow-hidden">
              <div className="relative group min-w-[160px]">
                <select
                  className="w-full appearance-none bg-transparent py-3.5 pl-5 pr-10 text-sm text-gray-600 outline-none cursor-pointer hover:bg-gray-50"
                  value={filters.role}
                  onChange={(e) =>
                    setFilters({ ...filters, role: e.target.value })
                  }
                >
                  <option value="">All Roles</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>
                <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative group min-w-[160px]">
                <select
                  className="w-full appearance-none bg-transparent py-3.5 pl-5 pr-10 text-sm text-gray-600 outline-none cursor-pointer hover:bg-gray-50"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="blocked">Blocked</option>
                </select>
                <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <button
            onClick={resetFilters}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-red-100 text-red-500 rounded-xl font-medium shadow-sm hover:bg-red-50 w-full xl:w-auto"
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
                    Joined Date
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
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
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
                      <td className="py-4 px-6 text-sm font-medium text-gray-800 capitalize">
                        {user.name}
                      </td>
                      <td className="py-4 px-6 text-sm text-gray-600">
                        {user.email}
                      </td>
                      <td className="py-4 px-6 text-sm text-gray-600">
                        {user.date}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                            user.status === "active"
                              ? "bg-green-50 text-green-600 border-green-100"
                              : "bg-red-50 text-red-600 border-red-100"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-6">
                          {/* Block/Unblock Button */}
                          <button
                            onClick={() => handleToggleStatus(user.id)}
                            className="flex flex-col items-center gap-1 group/btn"
                          >
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                user.status === "active"
                                  ? "bg-red-50 text-red-500 group-hover/btn:bg-red-100"
                                  : "bg-green-50 text-green-500 group-hover/btn:bg-green-100"
                              }`}
                            >
                              {user.status === "active" ? (
                                <FaBan size={14} />
                              ) : (
                                <FaCheckCircle size={14} />
                              )}
                            </div>
                            <span
                              className={`text-[10px] font-medium ${user.status === "active" ? "text-red-400" : "text-green-400"}`}
                            >
                              {user.status === "active" ? "Block" : "Unblock"}
                            </span>
                          </button>

                          {/* Email Button */}
                          <button
                            onClick={() => openEmailModal(user.email)}
                            className="flex flex-col items-center gap-1 group/btn"
                          >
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
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-gray-500">
                      No users found matching filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- EMAIL MODAL --- */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            <div className="bg-gradient-to-r from-[#4AA6F4] to-[#D75BF6] p-4 flex justify-between items-center text-white">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <FaEnvelope /> Send Email to User
              </h3>
              <button
                onClick={() => setIsEmailModalOpen(false)}
                className="hover:bg-white/20 p-1 rounded-full transition-colors"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSendEmail} className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To
                </label>
                <input
                  type="email"
                  value={selectedUserEmail}
                  disabled
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="e.g. Important Update regarding your account"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4AA6F4] outline-none text-gray-900 bg-white"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  required
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  rows="5"
                  placeholder="Type your message here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4AA6F4] outline-none resize-none text-gray-900 bg-white"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(false)}
                  className="px-5 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sendingEmail}
                  className="px-5 py-2 text-white bg-gradient-to-r from-[#4AA6F4] to-[#D75BF6] hover:shadow-md hover:opacity-90 rounded-lg font-medium transition-all flex items-center gap-2"
                >
                  {sendingEmail ? "Sending..." : "Send Email"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;

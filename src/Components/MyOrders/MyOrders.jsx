// src/Components/MyOrders/MyOrders.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// --- MOCK DATA ---
const orders = [
  {
    id: 1,
    date: "30/08/2025 11:45 am",
    orderNo: "267836487228",
    title: "Coldplay Live Concert",
    price: 49,
    qty: 2,
    total: 98,
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    status: "upcoming",
  },
  {
    id: 2,
    date: "20/08/2025 11:45 am",
    orderNo: "267854627829",
    title: "Light Festival Fusion",
    price: 99,
    qty: 2,
    total: 198,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    status: "past",
  },
  {
    id: 3,
    date: "22/07/2025 01:05 pm",
    orderNo: "267856487228",
    title: "Coldplay Live Concert",
    price: 49,
    qty: 2,
    total: 98,
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    status: "cancelled",
  },
  {
    id: 4,
    date: "30/06/2025 11:45 am",
    orderNo: "267854627829",
    title: "Light Festival Fusion",
    price: 99,
    qty: 2,
    total: 198,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    status: "upcoming",
  },
];

const MyOrders = () => {
  const [activeTab, setActiveTab] = useState("all");
  const navigate = useNavigate();

  const filteredOrders =
    activeTab === "all"
      ? orders
      : orders.filter((order) => order.status === activeTab);

  const tabs = [
    { id: "all", label: "All" },
    { id: "upcoming", label: "Upcoming" },
    { id: "past", label: "Past" },
    { id: "cancelled", label: "Cancelled" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-0 sm:py-12 px-0 sm:px-6 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden min-h-[600px]">
        {/* --- Header Section --- */}
        <div className="px-8 pt-8 pb-4">
          <h2 className="text-3xl font-bold text-gray-900">My Orders</h2>
        </div>

        {/* --- Tabs --- */}
        <div className="px-8 border-b border-gray-200">
          <div className="flex items-center gap-4 text-sm sm:text-base font-medium text-gray-500 pb-4 overflow-x-auto">
            {tabs.map((tab, index) => (
              <React.Fragment key={tab.id}>
                {index > 0 && (
                  <span className="text-gray-300 font-light text-lg">|</span>
                )}

                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === tab.id
                      ? "text-black font-bold"
                      : "hover:text-gray-800"
                  }`}
                >
                  {tab.label}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* --- Orders List --- */}
        <div className="bg-gray-50/50 p-6 sm:p-8 space-y-6">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              No orders found in this category.
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
              >
                {/* Order Header Row */}
                <div className="bg-gray-50 px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm text-gray-500 border-b border-gray-100 gap-2 sm:gap-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
                    <span>{order.date}</span>
                    <span className="hidden sm:block text-gray-300">|</span>
                    <span>
                      Order No:{" "}
                      <span className="text-gray-700">{order.orderNo}</span>
                    </span>
                  </div>
                  <div className="font-semibold text-gray-900 text-base">
                    Total: <span className="text-gray-900">${order.total}</span>
                  </div>
                </div>

                {/* Order Body */}
                <div className="p-6 flex flex-col sm:flex-row items-center gap-6">
                  {/* Image */}
                  <div className="w-full sm:w-24 h-36 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={order.image}
                      alt={order.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 w-full text-center sm:text-left">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {order.title}
                    </h3>
                    <p className="text-gray-600 font-medium">
                      ${order.price} x {order.qty}
                    </p>
                  </div>

                  {/* Action Button */}
                  <div className="w-full sm:w-auto">
                    <button
                      onClick={() =>
                        navigate("/orderdetails", { state: { order } })
                      }
                      className="w-full sm:w-auto px-6 py-2.5 border border-gray-300 text-[#4aa5f4] font-semibold rounded-xl hover:bg-blue-50 transition-colors text-sm cursor-pointer"
                    >
                      More details
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;

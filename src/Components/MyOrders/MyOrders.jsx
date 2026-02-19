// src/Components/MyOrders/MyOrders.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const MyOrders = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.email) return;

      try {
        setLoading(true);

        const [ticketsRes, hotelsRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/api/ticketBooking/user/${user.email}`),
          axios.get(`${API_BASE_URL}/api/hotelBooking/user/${user.email}`),
        ]);

        const formattedOrders = [];

        // --- FORMAT TICKET BOOKINGS ---
        if (ticketsRes.data) {
          for (const ticket of ticketsRes.data) {
            const eventData = ticket.eventId || {};

            let status = "upcoming";
            if (eventData.date) {
              const eventDate = new Date(eventData.date);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              if (eventDate < today) status = "past";
            }

            formattedOrders.push({
              id: ticket._id,
              type: "ticket",
              date: new Date(ticket.createdAt).toLocaleString(),
              orderNo:
                ticket.transactionId || ticket._id.slice(-8).toUpperCase(),
              title: ticket.eventName || eventData.eventName || "Event Ticket",
              price: ticket.pricePerTicket,
              qty: ticket.adults + ticket.children,
              total: ticket.totalAmount,
              image:
                eventData.mediaFiles?.[0] ||
                "https://via.placeholder.com/400x300?text=Ticket",
              status: status,
              raw: ticket,
            });
          }
        }

        // --- FORMAT HOTEL BOOKINGS ---
        if (hotelsRes.data) {
          for (const hotel of hotelsRes.data) {
            let status = "upcoming";
            if (hotel.checkIn !== "TBD") {
              const checkInDate = new Date(hotel.checkIn);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              if (checkInDate < today) status = "past";
            }

            formattedOrders.push({
              id: hotel._id,
              type: "hotel",
              date: new Date(hotel.createdAt).toLocaleString(),
              orderNo: hotel.transactionId || hotel._id.slice(-8).toUpperCase(),
              title: `Hotel: ${hotel.hotelName}`,
              price: hotel.pricePerNight,
              qty: hotel.guests || 1, // Or nights
              total: hotel.totalAmount,
              image:
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop", // Placeholder for hotel
              status: status,
              raw: hotel,
            });
          }
        }

        formattedOrders.sort((a, b) => new Date(b.date) - new Date(a.date));

        setOrders(formattedOrders);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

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

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl font-medium text-gray-600">
          Please log in to view your orders.
        </p>
      </div>
    );
  }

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
                      ? "text-black font-bold border-b-2 border-black -mb-[17px] pb-4" // Added visual indicator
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
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              No {activeTab !== "all" ? activeTab : ""} orders found.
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
                      <span className="text-gray-700 font-mono">
                        {order.orderNo}
                      </span>
                    </span>
                    {/* Badge showing type */}
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${order.type === "ticket" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}
                    >
                      {order.type}
                    </span>
                  </div>
                  <div className="font-semibold text-gray-900 text-base">
                    Total: <span className="text-gray-900">₹{order.total}</span>
                  </div>
                </div>

                {/* Order Body */}
                <div className="p-6 flex flex-col sm:flex-row items-center gap-6">
                  {/* Image */}
                  <div className="w-full sm:w-32 h-40 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-100">
                    <img
                      src={order.image}
                      alt={order.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 w-full text-center sm:text-left space-y-1">
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-1">
                      {order.title}
                    </h3>
                    <p className="text-gray-600 font-medium text-sm">
                      ₹{order.price} x {order.qty}{" "}
                      {order.type === "ticket" ? "Tickets" : "Nights"}
                    </p>
                    {/* Status Badge */}
                    <span
                      className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${
                        order.status === "upcoming"
                          ? "bg-green-100 text-green-700"
                          : order.status === "past"
                            ? "bg-gray-200 text-gray-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </span>
                  </div>

                  {/* Action Button */}
                  <div className="w-full sm:w-auto mt-4 sm:mt-0">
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

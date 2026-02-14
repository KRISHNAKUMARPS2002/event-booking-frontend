// src/Components/Cart/Cart.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // Import Auth
import { RiDeleteBin6Line } from "react-icons/ri";
import { BiCalendar, BiMap } from "react-icons/bi";
import ConfirmationModal from "../Shared/ConfirmationModal";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [cartData, setCartData] = useState({ tickets: [], hotels: [] });
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // --- FETCH CART ---
  const fetchCart = async () => {
    if (!user?.email) return;
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/cart/${user.email}`);
      const data = await res.json();
      if (data.success) {
        setCartData(data.cart || { tickets: [], hotels: [] });
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  // --- CALCULATIONS ---
  // 1. Calculate Ticket Total
  const ticketTotal = cartData.tickets.reduce(
    (sum, t) => sum + (t.totalPrice || 0),
    0,
  );

  // 2. Calculate Hotel Total
  const hotelTotal = cartData.hotels.reduce(
    (sum, h) => sum + h.price * (h.quantity || 1),
    0,
  );

  const subtotal = ticketTotal + hotelTotal;
  const discount = subtotal > 0 ? 0 : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  // --- DELETE HANDLER ---
  const initiateDelete = (type, id) => {
    setDeleteTarget({ type, id });
  };

  const executeDelete = async () => {
    if (!deleteTarget || !user?.email) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/cart/remove`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          type: deleteTarget.type,
          itemId: deleteTarget.id,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setCartData(data.cart);
      }
    } catch (error) {
      console.error("Error removing item:", error);
      alert("Failed to remove item");
    } finally {
      setDeleteTarget(null);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to view your cart.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4aa5f4]"></div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-10 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-0 mt-0 lg:mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">Your Cart</h1>
              <p className="text-gray-500 text-lg">
                Review your selected events and hotels
              </p>
            </div>

            {/* Empty State */}
            {cartData.tickets.length === 0 && cartData.hotels.length === 0 && (
              <div className="p-10 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500">Your cart is empty.</p>
                <button
                  onClick={() => navigate("/")}
                  className="mt-4 text-[#4aa5f4] font-bold hover:underline"
                >
                  Browse Events
                </button>
              </div>
            )}

            {/* TICKETS LIST */}
            {cartData.tickets.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-4 text-gray-800">
                  Tickets
                </h2>
                <div className="space-y-4">
                  {cartData.tickets.map((ticket) => (
                    <div
                      key={ticket._id}
                      className="bg-gray-100 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row gap-4 relative"
                    >
                      <div className="w-full sm:w-40 h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-sm">
                        <img
                          src={ticket.image}
                          alt={ticket.eventName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="text-base font-bold text-gray-900">
                              {ticket.eventName}
                            </h3>
                            <span className="text-lg font-bold text-gray-900">
                              ₹{ticket.totalPrice}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <BiCalendar /> {ticket.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <BiMap /> {ticket.location}
                            </span>
                          </div>
                          <div className="mt-2 text-xs text-gray-600 bg-white inline-block px-2 py-1 rounded border border-gray-200">
                            {ticket.seatType} • {ticket.adults} Adults,{" "}
                            {ticket.children} Kids
                          </div>
                        </div>
                        <div className="flex justify-end mt-2">
                          <button
                            onClick={() => initiateDelete("ticket", ticket._id)}
                            className="text-gray-400 hover:text-red-500 transition p-1.5 cursor-pointer flex items-center gap-1 text-xs"
                          >
                            <RiDeleteBin6Line size={16} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* HOTELS LIST */}
            {cartData.hotels.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-4 text-gray-800">Hotels</h2>
                <div className="space-y-4">
                  {cartData.hotels.map((hotel) => (
                    <div
                      key={hotel._id}
                      className="bg-gray-100 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row gap-4"
                    >
                      <div className="w-full sm:w-40 h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-sm">
                        <img
                          src={hotel.image}
                          alt={hotel.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="text-base font-bold text-gray-900">
                              {hotel.name}
                            </h3>
                            <span className="text-lg font-bold text-gray-900">
                              ₹{hotel.price * hotel.quantity}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {hotel.roomName}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Qty: {hotel.quantity}
                          </p>
                        </div>
                        <div className="flex justify-end mt-2">
                          <button
                            onClick={() => initiateDelete("hotel", hotel._id)}
                            className="text-gray-400 hover:text-red-500 transition p-1.5 cursor-pointer flex items-center gap-1 text-xs"
                          >
                            <RiDeleteBin6Line size={16} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* --- RIGHT COLUMN: Summary --- */}
          <div className="lg:col-span-2 sticky top-4 h-fit">
            <div className="bg-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100/50">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Subtotal</span>
                  <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2">
                  <span>Total</span>
                  <span>₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                disabled={subtotal === 0}
                onClick={() => alert("Payment Integration Next!")}
                className={`w-full mt-8 py-4 rounded-xl font-bold text-lg transition shadow-lg ${
                  subtotal === 0
                    ? "bg-gray-300 cursor-not-allowed text-gray-500"
                    : "bg-[#4aa5f4] text-white hover:bg-[#3b94e3] cursor-pointer"
                }`}
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmationModal
        isOpen={!!deleteTarget}
        title="Remove Item?"
        message="Are you sure you want to remove this item?"
        onClose={() => setDeleteTarget(null)}
        onConfirm={executeDelete}
      />
    </div>
  );
};

export default Cart;

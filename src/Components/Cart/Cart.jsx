// src/Components/Cart/Cart.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiMinus, HiPlus } from "react-icons/hi";
import { BiCalendar, BiMap } from "react-icons/bi";
import ConfirmationModal from "../Shared/ConfirmationModal"; // Adjust path if needed

// --- Dummy Data  ---
const DUMMY_CART = {
  ticket: {
    _id: "t1",
    eventName: "Coldplay Live Concert",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    description: "Experience an unforgettable night of live music",
    date: "Sep 10, 08:00 PM",
    location: "Riyadh Arena",
    adults: 2,
    children: 0,
    pricePerTicket: 49.5,
  },
  hotels: [
    {
      _id: "h1",
      name: "Grand Riyadh Hotel",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
      description: "Deluxe King Room with Breakfast",
      date: "Sep 10 - Sep 12",
      price: 240.99,
      quantity: 2,
    },
  ],
};

const Cart = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState(DUMMY_CART);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const ticket = cart.ticket;
  const hotels = cart.hotels || [];

  // --- Calculations ---

  // Ticket Totals
  const ticketQty = ticket ? ticket.adults + ticket.children : 0;
  const ticketTotal = ticket ? ticket.pricePerTicket * ticketQty : 0;

  // Hotel Totals
  const hotelTotal = hotels.reduce(
    (sum, h) => sum + h.price * (h.quantity || 1),
    0,
  );

  const subtotal = ticketTotal + hotelTotal;
  const discount = subtotal > 0 ? 10.0 : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  // --- Handlers ---

  const updateTicketQty = (delta) => {
    if (!ticket) return;
    const newAdults = Math.max(ticket.adults + delta, 1);
    const updatedCart = { ...cart, ticket: { ...ticket, adults: newAdults } };
    setCart(updatedCart);
  };

  // Update Hotel Quantity
  const updateHotelQty = (index, delta) => {
    const updatedHotels = [...hotels];
    const currentQty = updatedHotels[index].quantity || 1;
    const newQty = Math.max(1, currentQty + delta);

    updatedHotels[index] = { ...updatedHotels[index], quantity: newQty };
    setCart({ ...cart, hotels: updatedHotels });
  };

  // --- Delete Logic with Modal ---
  const initiateDelete = (type, index = null) => {
    setDeleteTarget({ type, index });
  };

  const executeDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === "ticket") {
      setCart({ ...cart, ticket: null });
    } else if (deleteTarget.type === "hotel") {
      const updatedHotels = hotels.filter((_, i) => i !== deleteTarget.index);
      setCart({ ...cart, hotels: updatedHotels });
    }
    setDeleteTarget(null);
  };

  const proceedToPay = () => {
    alert("This is a UI Demo. Payment integration coming next.");
  };

  return (
    <div className="bg-white min-h-screen py-10 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-0 mt-0 lg:mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-3 space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">Your Cart</h1>
              <p className="text-gray-500 text-lg">
                Review your selected events and hotels before checkout
              </p>
            </div>

            {/* Empty State Check */}
            {!ticket && hotels.length === 0 && (
              <div className="p-10 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500">Your cart is empty.</p>
                <button
                  onClick={() => setCart(DUMMY_CART)}
                  className="mt-4 text-blue-500 underline text-sm"
                >
                  Reset Demo Data
                </button>
              </div>
            )}

            {/* Tickets Section */}
            {ticket && (
              <div>
                <h2 className="text-lg font-bold mb-4 text-gray-800">
                  Tickets
                </h2>
                <div className="bg-gray-100 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row gap-4 relative group">
                  <div className="w-full sm:w-40 h-32 sm:h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-sm">
                    <img
                      src={ticket.image}
                      alt={ticket.eventName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-base font-bold text-gray-900">
                            {ticket.eventName}
                          </h3>
                          <p className="text-gray-500 text-xs mt-1 line-clamp-1">
                            {ticket.description}
                          </p>
                        </div>
                        <span className="text-lg font-bold text-gray-900">
                          ${ticketTotal.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <BiCalendar className="text-base" />
                          <span>{ticket.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BiMap className="text-base" />
                          <span>{ticket.location}</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">
                        ${ticket.pricePerTicket} per ticket
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3 sm:mt-0">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateTicketQty(-1)}
                          className="w-7 h-7 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm cursor-pointer"
                        >
                          <HiMinus size={14} />
                        </button>
                        <span className="font-semibold text-base w-4 text-center">
                          {ticketQty}
                        </span>
                        <button
                          onClick={() => updateTicketQty(1)}
                          className="w-7 h-7 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm cursor-pointer"
                        >
                          <HiPlus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => initiateDelete("ticket")}
                        className="text-gray-400 hover:text-red-500 transition p-1.5 cursor-pointer"
                      >
                        <RiDeleteBin6Line size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Hotels Section */}
            {hotels.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-4 text-gray-800">Hotels</h2>
                <div className="flex flex-col gap-4">
                  {hotels.map((hotel, index) => (
                    <div
                      key={hotel._id || index}
                      className="bg-gray-100 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row gap-4"
                    >
                      <div className="w-full sm:w-40 h-32 sm:h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-sm">
                        <img
                          src={hotel.image}
                          alt={hotel.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-base font-bold text-gray-900">
                                {hotel.name}
                              </h3>
                              <p className="text-gray-500 text-xs mt-1 line-clamp-1">
                                {hotel.description}
                              </p>
                            </div>
                            <span className="text-lg font-bold text-gray-900">
                              $
                              {(hotel.price * (hotel.quantity || 1)).toFixed(2)}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <BiCalendar className="text-base" />
                              <span>{hotel.date}</span>
                            </div>
                          </div>
                          <p className="text-[10px] text-gray-400 mt-1">
                            Luxury Suite • ${hotel.price} per night
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3 sm:mt-0">
                          {/* Hotel Counter */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateHotelQty(index, -1)}
                              className="w-7 h-7 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm cursor-pointer"
                            >
                              <HiMinus size={14} />
                            </button>
                            <span className="font-semibold text-base w-4 text-center">
                              {hotel.quantity || 1}
                            </span>
                            <button
                              onClick={() => updateHotelQty(index, 1)}
                              className="w-7 h-7 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm cursor-pointer"
                            >
                              <HiPlus size={14} />
                            </button>
                          </div>

                          <button
                            onClick={() => initiateDelete("hotel", index)}
                            className="text-gray-400 hover:text-red-500 transition p-1.5 cursor-pointer"
                          >
                            <RiDeleteBin6Line size={18} />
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
              <h2 className="text-xl font-bold mb-6">Review your cart</h2>

              {/* Mini Items List */}
              <div className="space-y-4 mb-8">
                {ticket && (
                  <div className="flex gap-4">
                    <img
                      src={ticket.image}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-900 leading-tight">
                        {ticket.eventName}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">{ticketQty}x</p>
                      <p className="text-sm font-semibold mt-1">
                        ${ticketTotal.toFixed(2)}
                      </p>
                    </div>
                  </div>
                )}
                {hotels.map((h, i) => (
                  <div key={i} className="flex gap-4">
                    <img
                      src={h.image}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-900 leading-tight">
                        {h.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {h.quantity || 1}x
                      </p>
                      <p className="text-sm font-semibold mt-1">
                        ${(h.price * (h.quantity || 1)).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Discount Input */}
              <div className="relative mb-6">
                <input
                  type="text"
                  placeholder="Discount code"
                  className="w-full bg-white border border-gray-200 rounded-lg pl-4 pr-16 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5b6cff] font-semibold text-sm px-2 hover:opacity-80 cursor-pointer">
                  Apply
                </button>
              </div>

              {/* Totals */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm">
                  <span>Discount</span>
                  <span className="font-medium text-green-600">
                    -${discount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={proceedToPay}
                className="w-full mt-8 bg-[#4aa5f4] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#3b94e3] transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- CONFIRMATION MODAL --- */}
      <ConfirmationModal
        isOpen={!!deleteTarget}
        title="Remove Item?"
        message="Are you sure you want to remove this item from your cart? This action cannot be undone."
        onClose={() => setDeleteTarget(null)}
        onConfirm={executeDelete}
      />
    </div>
  );
};

export default Cart;

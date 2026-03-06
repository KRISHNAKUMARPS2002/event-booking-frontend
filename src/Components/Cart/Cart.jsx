// src/Components/Cart/Cart.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { RiDeleteBin6Line } from "react-icons/ri";
import { BiCalendar, BiMap } from "react-icons/bi";
import { FiHome, FiAlertCircle } from "react-icons/fi";
import ConfirmationModal from "../Shared/ConfirmationModal";
// REMOVED: import { getStripe } from "../../../utils/stripe";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// --- HOTEL REQUIREMENT WARNING MODAL ---
const HotelRequirementWarningModal = ({
  isOpen,
  eventNames,
  onClose,
  onContinue,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 animate-slideUp space-y-5">
        <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mx-auto">
          <FiAlertCircle className="text-orange-600 text-2xl" />
        </div>

        <h2 className="text-xl font-bold text-gray-900 text-center">
          Hotel Booking Validation
        </h2>

        <p className="text-gray-600 text-center text-sm leading-relaxed">
          The following event(s) require a hotel booking:
        </p>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 space-y-2">
          {eventNames.map((name, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <FiHome className="text-orange-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-orange-900 font-medium">{name}</p>
            </div>
          ))}
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex gap-3">
          <FiAlertCircle className="text-orange-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-orange-800">
            You have hotel(s) in your cart, which satisfies the requirement. You
            can proceed to checkout.
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onContinue}
            className="flex-1 px-4 py-2.5 text-white font-semibold bg-gradient-to-r from-orange-500 to-orange-600 hover:opacity-90 rounded-lg transition-colors cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

// --- PDF TICKET CONFIRMATION MODAL ---
const PDFTicketConfirmationModal = ({
  isOpen,
  ticketCount,
  onClose,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 animate-slideUp space-y-5">
        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto">
          <span className="text-blue-600 text-2xl font-bold">📋</span>
        </div>

        <h2 className="text-xl font-bold text-gray-900 text-center">
          PDF Tickets Confirmation
        </h2>

        <p className="text-gray-600 text-center text-sm leading-relaxed">
          Your cart contains <strong>{ticketCount} PDF ticket(s)</strong>. After
          payment, you'll receive them via email.
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2 text-xs text-blue-900">
          <p className="font-medium">📧 Email Delivery:</p>
          <ul className="space-y-1 ml-4">
            <li>✓ Unique ticket for each booking</li>
            <li>✓ Sent immediately after payment</li>
            <li>✓ Print or show on phone at entry</li>
          </ul>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-gray-700 font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 text-white font-semibold bg-gradient-to-r from-blue-500 to-blue-600 hover:opacity-90 rounded-lg transition-colors cursor-pointer"
          >
            Proceed
          </button>
        </div>
      </div>
    </div>
  );
};

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [cartData, setCartData] = useState({ tickets: [], hotels: [] });
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // New Modal States
  const [showHotelWarning, setShowHotelWarning] = useState(false);
  const [showPDFConfirmation, setShowPDFConfirmation] = useState(false);
  const [hotelRequiredEventNames, setHotelRequiredEventNames] = useState([]);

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
  const ticketTotal = cartData.tickets.reduce(
    (sum, t) => sum + (Number(t.totalPrice) || 0),
    0,
  );

  const hotelTotal = cartData.hotels.reduce(
    (sum, h) => sum + h.price * (h.quantity || 1),
    0,
  );

  const subtotal = ticketTotal + hotelTotal;
  const discount = subtotal > 0 ? 0 : 0;
  const finalTotal = Math.max(0, subtotal - discount);

  // Count PDF tickets
  const pdfTicketCount = cartData.tickets.filter(
    (t) => t.ticketType === "pdf",
  ).length;

  // --- VALIDATION HELPERS ---
  const validateHotelRequirement = () => {
    // Find tickets that require hotel
    const ticketsRequiringHotel = cartData.tickets.filter(
      (t) => t.requiresHotel === true,
    );

    if (ticketsRequiringHotel.length === 0) {
      return { isValid: true };
    }

    // Check if user has at least one hotel
    const hasHotel = cartData.hotels.length > 0;

    if (!hasHotel) {
      return {
        isValid: false,
        eventNames: ticketsRequiringHotel.map((t) => t.eventName),
      };
    }

    return { isValid: true };
  };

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

  // --- STRIPE CHECKOUT HANDLER ---
  const handleCheckout = async () => {
    if (!user) return alert("Please login first");

    // 1. Validate hotel requirement
    const hotelValidation = validateHotelRequirement();
    if (!hotelValidation.isValid) {
      setHotelRequiredEventNames(hotelValidation.eventNames);
      setShowHotelWarning(true);
      return;
    }

    // 2. Show PDF confirmation if applicable
    if (pdfTicketCount > 0) {
      setShowPDFConfirmation(true);
      return;
    }

    // 3. Proceed to payment
    proceedToPayment();
  };

  // --- UPDATED PAYMENT HANDLER (Direct URL Redirect) ---
  const proceedToPayment = async () => {
    setProcessing(true);
    try {
      // 1. Create Session on Backend
      const res = await fetch(
        `${API_BASE_URL}/api/payment/create-checkout-session`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userEmail: user.email }),
        },
      );

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || "Checkout failed");
      }

      // 2. Redirect using the URL provided by Backend
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No payment URL returned");
      }

      // Note: setProcessing(false) won't execute as we redirect away
      // Only turn off processing if we fail
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Payment initialization failed: " + error.message);
      setProcessing(false);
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
                  Tickets ({cartData.tickets.length})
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
                              ₹{Number(ticket.totalPrice || 0).toFixed(2)}
                            </span>
                            <p className="text-xs text-gray-500 mt-1">
                              ₹{ticket.pricePerTicket} per person ×{" "}
                              {ticket.adults + ticket.children} × Qty{" "}
                              {ticket.quantity || 1}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <BiCalendar /> {ticket.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <BiMap /> {ticket.location}
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <span className="text-xs text-gray-600 bg-white inline-block px-2 py-1 rounded border border-gray-200">
                              {ticket.seatType} • {ticket.adults} Adults,{" "}
                              {ticket.children} Kids • Qty:{" "}
                              {ticket.quantity || 1}
                            </span>
                            {ticket.ticketType === "pdf" && (
                              <span className="text-xs bg-blue-100 text-blue-800 font-bold inline-block px-2 py-1 rounded border border-blue-200">
                                📋 PDF Ticket
                              </span>
                            )}
                            {ticket.requiresHotel && (
                              <span className="text-xs bg-pink-100 text-pink-800 font-bold inline-block px-2 py-1 rounded border border-pink-200 flex items-center gap-1">
                                <FiHome size={12} /> Hotel Required
                              </span>
                            )}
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
                <h2 className="text-lg font-bold mb-4 text-gray-800">
                  Hotels ({cartData.hotels.length})
                </h2>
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
                            Qty: {hotel.quantity} night(s)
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

              <div className="space-y-4">
                {/* Ticket Count */}
                {cartData.tickets.length > 0 && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Tickets ({cartData.tickets.length})</span>
                    <span className="font-medium">
                      ₹{ticketTotal.toFixed(2)}
                    </span>
                  </div>
                )}

                {/* Hotel Count */}
                {cartData.hotels.length > 0 && (
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Hotels ({cartData.hotels.length})</span>
                    <span className="font-medium">
                      ₹{hotelTotal.toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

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
                disabled={subtotal === 0 || processing}
                onClick={handleCheckout}
                className={`w-full mt-8 py-4 rounded-xl font-bold text-lg transition shadow-lg flex justify-center items-center gap-2 ${
                  subtotal === 0 || processing
                    ? "bg-gray-300 cursor-not-allowed text-gray-500"
                    : "bg-[#4aa5f4] text-white hover:bg-[#3b94e3] cursor-pointer active:scale-95"
                }`}
              >
                {processing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                    Processing...
                  </>
                ) : (
                  "Proceed to Pay"
                )}
              </button>

              {subtotal === 0 && (
                <p className="text-xs text-gray-500 text-center mt-3 italic">
                  Add items to your cart to proceed
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRMATION MODALS */}
      <ConfirmationModal
        isOpen={!!deleteTarget}
        title="Remove Item?"
        message="Are you sure you want to remove this item?"
        onClose={() => setDeleteTarget(null)}
        onConfirm={executeDelete}
      />

      <HotelRequirementWarningModal
        isOpen={showHotelWarning}
        eventNames={hotelRequiredEventNames}
        onClose={() => setShowHotelWarning(false)}
        onContinue={() => {
          setShowHotelWarning(false);
          if (pdfTicketCount > 0) {
            setShowPDFConfirmation(true);
          } else {
            proceedToPayment();
          }
        }}
      />

      <PDFTicketConfirmationModal
        isOpen={showPDFConfirmation}
        ticketCount={pdfTicketCount}
        onClose={() => setShowPDFConfirmation(false)}
        onConfirm={() => {
          setShowPDFConfirmation(false);
          proceedToPayment();
        }}
      />
    </div>
  );
};

export default Cart;

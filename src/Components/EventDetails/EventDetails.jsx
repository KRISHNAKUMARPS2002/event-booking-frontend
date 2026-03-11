// src/Components/EventDetails/EventDetails.jsx

import React, { useEffect, useState } from "react";

import { useParams, useNavigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import AuthModal from "../../Components/Shared/AuthModal";

import CustomDropdown from "../../Components/Shared/CustomDropdown";

import {
  RiDeleteBin6Line,
  RiMapPin2Line,
  RiCloseLine,
  RiTimeLine,
  RiTicketLine,
  RiCalendarEventLine,
} from "react-icons/ri";

import {
  IoStar,
  IoChevronDown,
  IoChevronBack,
  IoChevronForward,
} from "react-icons/io5";

import {
  FaDumbbell,
  FaPlane,
  FaRoad,
  FaWifi,
  FaSwimmingPool,
} from "react-icons/fa";

import { HiMinus, HiPlus } from "react-icons/hi";

import { FiHome, FiAlertCircle, FiCheckCircle } from "react-icons/fi";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// --- ROOM SELECTION MODAL COMPONENT ---
const RoomSelectionModal = ({ hotel, onClose, onConfirm }) => {
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!hotel) return null;

  const selectedRoom = hotel.rooms.find((r) => r._id === selectedRoomId);

  // Combine images for the slider (Main + Gallery)
  const images =
    hotel.gallery && hotel.gallery.length > 0
      ? hotel.gallery
      : [hotel.mainImage || "https://via.placeholder.com/800"];

  // Slider Handlers
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-2xl h-[95vh] sm:h-[85vh] rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slideUp">
        {/* --- Header --- */}
        <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-white z-20">
          <h2 className="text-lg font-bold text-gray-900 truncate pr-4">
            {hotel.name}
          </h2>
          <button
            onClick={onClose}
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition cursor-pointer"
          >
            <RiCloseLine size={20} />
          </button>
        </div>

        {/* --- Scrollable Content --- */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          {/* 1. IMAGE SLIDER */}
          <div className="relative w-full h-64 sm:h-72 bg-gray-200 group">
            <img
              src={images[currentImageIndex]}
              alt="Hotel"
              className="w-full h-full object-cover transition-opacity duration-500"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80"></div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md hover:bg-white/40 text-white rounded-full transition opacity-0 group-hover:opacity-100"
                >
                  <IoChevronBack size={20} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md hover:bg-white/40 text-white rounded-full transition opacity-0 group-hover:opacity-100"
                >
                  <IoChevronForward size={20} />
                </button>
              </>
            )}

            {/* Image Counter */}
            <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/20">
              {currentImageIndex + 1} / {images.length}
            </div>

            {/* Location on Image */}
            <div className="absolute bottom-4 left-4 text-white">
              <p className="flex items-center gap-1.5 text-sm font-medium shadow-sm">
                <RiMapPin2Line className="text-[#4aa5f4]" /> {hotel.location}
              </p>
            </div>
          </div>

          {/* 2. DETAILS SECTION */}
          <div className="p-5 space-y-6">
            {/* Description */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                About this stay
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {hotel.description ||
                  "Enjoy a luxury stay with top-tier amenities close to the event venue."}
              </p>

              {/* Amenities Badges */}
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-full flex items-center gap-1">
                  <FaWifi /> Free WiFi
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-full flex items-center gap-1">
                  <FaSwimmingPool /> Pool
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-full flex items-center gap-1">
                  <FaDumbbell /> Gym
                </span>
              </div>
            </div>

            {/* Room Selection List */}
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-3 ml-1">
                Select Room Type
              </h3>
              <div className="space-y-3">
                {hotel.rooms.map((room) => (
                  <div
                    key={room._id}
                    onClick={() => setSelectedRoomId(room._id)}
                    className={`relative bg-white border rounded-xl p-4 cursor-pointer transition-all duration-200 shadow-sm ${
                      selectedRoomId === room._id
                        ? "border-[#4aa5f4] ring-1 ring-[#4aa5f4] bg-blue-50/10"
                        : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-gray-900 text-base">
                          {room.name}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${room.roomsAvailable < 5 ? "bg-red-500" : "bg-green-500"}`}
                          ></span>
                          {room.roomsAvailable} rooms left
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-[#4aa5f4]">
                          ₹{room.price}
                        </p>
                        <p className="text-[10px] text-gray-400 font-medium">
                          per night
                        </p>
                      </div>
                    </div>

                    {/* Selection Checkbox UI */}
                    <div
                      className={`mt-3 pt-3 border-t border-gray-100 flex justify-end`}
                    >
                      <div
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                          selectedRoomId === room._id
                            ? "bg-[#4aa5f4] text-white"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {selectedRoomId === room._id
                          ? "Selected"
                          : "Select Room"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- Sticky Footer --- */}
        <div className="p-4 border-t border-gray-200 bg-white flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
          {selectedRoom ? (
            <div>
              <p className="text-xs text-gray-500 font-medium">Total Price</p>
              <div className="flex items-baseline gap-1">
                <p className="text-xl font-bold text-gray-900">
                  ₹{selectedRoom.price}
                </p>
                <span className="text-xs text-gray-400">/ night</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500 font-medium italic">
              Select a room
            </p>
          )}

          <button
            disabled={!selectedRoomId}
            onClick={() => onConfirm(hotel, selectedRoom)}
            className={`px-8 py-3 rounded-xl font-bold text-white transition-all shadow-lg transform active:scale-95 ${
              selectedRoomId
                ? "bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] hover:shadow-blue-500/25 cursor-pointer"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// --- HOTEL REQUIREMENT WARNING MODAL ---
const HotelRequirementModal = ({ eventName, onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 animate-slideUp space-y-5">
        <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-full mx-auto">
          <FiHome className="text-pink-600 text-2xl" />
        </div>

        <h2 className="text-xl font-bold text-gray-900 text-center">
          Hotel Booking Required
        </h2>

        <p className="text-gray-600 text-center text-sm leading-relaxed">
          <strong>{eventName}</strong> requires a valid hotel booking to
          purchase tickets. Please add a hotel to your cart first.
        </p>

        <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 flex gap-3">
          <FiAlertCircle className="text-pink-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-pink-800">
            You need to book accommodation at one of the nearby hotels before
            proceeding with ticket purchase.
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
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 text-white font-semibold bg-gradient-to-r from-pink-500 to-pink-600 hover:opacity-90 rounded-lg transition-colors cursor-pointer"
          >
            Browse Hotels
          </button>
        </div>
      </div>
    </div>
  );
};

// --- PDF TICKET INFO MODAL ---
const PDFTicketInfoModal = ({ eventName, totalPages, onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 animate-slideUp space-y-5">
        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto">
          <FiCheckCircle className="text-blue-600 text-2xl" />
        </div>

        <h2 className="text-xl font-bold text-gray-900 text-center">
          PDF Ticket System
        </h2>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
          <p className="text-sm text-blue-900 font-medium">
            This event uses a unique PDF ticket system:
          </p>
          <ul className="space-y-2 text-xs text-blue-800">
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>
                <strong>{totalPages} individual tickets</strong> are available
                (one per page)
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>
                Each ticket is <strong>unique</strong> and can only be used once
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>
                You'll receive your ticket <strong>via email</strong> after
                booking
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>
                Print or show the PDF on your phone at the{" "}
                <strong>event gate</strong>
              </span>
            </li>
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

// --- MAIN PAGE COMPONENT ---
const EventDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id: eventId } = useParams();
  const { user } = useAuth();

  // --- STATE ---
  const [event, setEvent] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Booking State
  const [seatType, setSeatType] = useState("");
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [selectedHotelForModal, setSelectedHotelForModal] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [cartTicketId, setCartTicketId] = useState(null);

  // New Modals
  const [showHotelRequirementModal, setShowHotelRequirementModal] =
    useState(false);
  const [showPDFTicketInfoModal, setShowPDFTicketInfoModal] = useState(false);

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // 1. Fetch Event Details
        const eventRes = await fetch(`${API_BASE_URL}/api/events/${eventId}`);
        const eventData = await eventRes.json();

        if (!eventData.success) {
          throw new Error("Event not found");
        }

        setEvent(eventData.data);

        // Set default seat type
        if (eventData.data.seatingCategories?.length > 0) {
          setSeatType(eventData.data.seatingCategories[0].name);
        }

        // 2. Fetch All Hotels
        const hotelsRes = await fetch(`${API_BASE_URL}/api/hotels/all-hotels`);
        const hotelsData = await hotelsRes.json();

        if (hotelsData.success) {
          setHotels(hotelsData.data);
        }
      } catch (err) {
        console.error("Error fetching details:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (eventId) {
      fetchData();
    }
  }, [eventId]);

  // --- CALCULATIONS ---
  const selectedCategory =
    event?.seatingCategories.find((c) => c.name === seatType) || {};
  // FIX #1: Add F1 mode derived state
  const isF1ModeActive = !!selectedCategory?.isF1Mode;
  const pricePerPerson = selectedCategory.price || 0;
  const totalAmount = (adultCount + childCount) * pricePerPerson;

  // --- HANDLERS ---
  const handleAddToCart = async (isDirectBooking = false) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    if (event.requiresHotel) {
      setShowHotelRequirementModal(true);
      return;
    }

    if (event.ticketType === "pdf") {
      setShowPDFTicketInfoModal(true);
      return;
    }

    proceedToAddTicketToCart(isDirectBooking);
  };

  const proceedToAddTicketToCart = async (isDirectBooking = false) => {
    // FIX #2: Pass isF1Mode and stadiumMapUrl into cart data
    const ticketData = {
      eventId: event._id,
      eventName: event.eventName,
      image: event.mediaFiles?.[0] || "",
      seatType,
      adults: adultCount,
      children: childCount,
      pricePerTicket: pricePerPerson,
      totalPrice: totalAmount,
      date: event.date,
      time: event.time,
      location: event.location,
      ticketType: event.ticketType,
      requiresHotel: event.requiresHotel || false,
      isF1Mode: !!selectedCategory?.isF1Mode,
      stadiumMapUrl: event.stadiumMapUrl || null,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/cart/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          type: "ticket",
          itemData: ticketData,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setCartTicketId(event._id);

        if (isDirectBooking) {
          // DIRECT BOOKING: Go straight to cart
          navigate("/cart");
        } else {
          // STANDARD ADD: Show alert
          alert("Ticket added to cart successfully!");
        }
      } else {
        alert(data.message || "Failed to add to cart");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Error adding to cart");
    }
  };

  const handleAddHotelFromModal = async (hotel, room) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    // FIX: Simplified the hotel check - event._id will always exist for loaded event
    if (!event?._id) {
      setSelectedHotelForModal(null);
      return alert("Event not loaded properly.");
    }

    const hotelData = {
      hotelId: hotel.id,
      name: hotel.name,
      location: hotel.location,
      roomName: room.name,
      roomId: room._id,
      price: room.price,
      image: hotel.mainImage,
      quantity: 1,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/cart/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail: user.email,
          type: "hotel",
          itemData: hotelData,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert(`${room.name} at ${hotel.name} added to cart!`);
        setSelectedHotelForModal(null);
      } else {
        alert(data.message || "Failed to add hotel");
      }
    } catch (error) {
      console.error("Error adding hotel:", error);
      alert("Error adding hotel to cart");
    }
  };

  const handleAuthModalLogin = () => {
    setIsAuthModalOpen(false);
    navigate("/login", { state: { from: location } });
  };

  // --- RENDER HELPERS ---
  const mapHotelToUI = (dbHotel) => {
    const startPrice =
      dbHotel.roomCategories?.length > 0
        ? Math.min(...dbHotel.roomCategories.map((r) => r.price))
        : 0;

    return {
      id: dbHotel._id,
      name: dbHotel.hotelName,
      location: dbHotel.location,
      distance: dbHotel.distance || "",
      hotelCategory: dbHotel.hotelCategory || "Featured",
      price: startPrice,
      mainImage: dbHotel.mediaFiles?.[0] || "https://via.placeholder.com/400",
      gallery: dbHotel.mediaFiles || [],
      amenities: ["Free WiFi", "Pool", "Gym"],
      description: dbHotel.description,
      rooms: dbHotel.roomCategories || [],
    };
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4aa5f4]"></div>
      </div>
    );

  if (error || !event)
    return (
      <div className="h-screen flex flex-col items-center justify-center text-red-500">
        <h2 className="text-2xl font-bold">Error loading event</h2>
        <p>{error || "Event not found"}</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 text-blue-500 underline"
        >
          Go Home
        </button>
      </div>
    );

  return (
    // FIX #3: Upgrade root page wrapper for F1 mode
    <div
      className={`min-h-screen pb-20 font-sans transition-colors duration-300 ${
        isF1ModeActive ? "bg-[#0b0b0f] text-white" : "bg-gray-50"
      }`}
    >
      {/* Hero Section */}
      <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
        <img
          src={event.mediaFiles?.[0] || "https://via.placeholder.com/1200"}
          alt={event.eventName}
          className="w-full h-full object-cover"
        />
        {/* FIX #4: Upgrade hero overlay for F1 mode */}
        <div
          className={`absolute inset-0 flex flex-col justify-end p-6 md:p-8 ${
            isF1ModeActive
              ? "bg-gradient-to-t from-black via-black/80 to-red-950/20"
              : "bg-gradient-to-t from-black/90 via-black/40 to-transparent"
          }`}
        >
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="bg-[#4aa5f4] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {event.eventCategory || "Event"}
            </span>
            {event.requiresHotel && (
              <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <FiHome /> Hotel Required
              </span>
            )}
            {/* FIX #4: Add F1 badge in hero */}
            {isF1ModeActive && (
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                F1 Mode
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-3xl lg:text-4xl font-bold text-white uppercase tracking-wide drop-shadow-lg leading-tight">
            {event.eventName}
          </h1>
          <div className="text-white mt-4 flex flex-wrap gap-4 text-sm font-medium opacity-90">
            <span className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg">
              <RiCalendarEventLine className="text-[#4aa5f4]" /> {event.date}
            </span>
            <span className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg">
              <RiTimeLine className="text-[#4aa5f4]" /> {event.time}
            </span>
            <span className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg">
              <RiMapPin2Line className="text-[#4aa5f4]" /> {event.location}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10 space-y-12 pt-8">
        {/* Booking Card */}
        {/* FIX #5: Upgrade booking card container for F1 mode */}
        <div
          className={`rounded-2xl shadow-xl p-6 md:p-8 flex flex-col md:flex-row gap-8 relative z-20 border transition-colors duration-300 ${
            isF1ModeActive
              ? "bg-gradient-to-br from-[#101010] via-[#151515] to-[#0b0b0f] border-red-500/20"
              : "bg-white border-transparent"
          }`}
        >
          <div className="w-full md:w-56 h-48 md:h-56 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100 shadow-lg group">
            <img
              src={event.mediaFiles?.[0] || "https://via.placeholder.com/400"}
              alt=""
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
          </div>

          <div className="flex-1 space-y-8">
            <div>
              {/* FIX #6: Update About Event title for F1 mode */}
              <h3
                className={`font-bold mb-2 text-lg ${
                  isF1ModeActive ? "text-white" : "text-gray-900"
                }`}
              >
                About Event
              </h3>
              {/* FIX #6: Update About Event description for F1 mode */}
              <p
                className={`text-sm leading-relaxed ${
                  isF1ModeActive ? "text-gray-300" : "text-gray-600"
                }`}
              >
                {event.description || "No description available."}
              </p>
              {/* FIX #7: Make ticket badges react to F1 mode */}
              <div className="mt-4 flex flex-wrap gap-2">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold ${
                    isF1ModeActive
                      ? "bg-red-500/10 text-red-300 border border-red-500/20"
                      : "bg-indigo-50 text-indigo-700"
                  }`}
                >
                  <RiTicketLine />
                  {event.ticketType === "pdf"
                    ? "PDF Ticket System"
                    : "Digital Entry Ticket"}
                </div>

                {event.requiresHotel && (
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold ${
                      isF1ModeActive
                        ? "bg-pink-500/10 text-pink-300 border border-pink-500/20"
                        : "bg-pink-50 text-pink-700"
                    }`}
                  >
                    <FiHome />
                    Hotel Booking Required
                  </div>
                )}

                {/* FIX #7: Add dedicated F1 badge under About Event */}
                {isF1ModeActive && (
                  <div className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider">
                    <RiTicketLine />
                    F1 Experience
                  </div>
                )}
              </div>

              {event.bookingNote && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
                    Important Booking Note
                  </p>
                  <p className="text-sm text-amber-900 leading-relaxed">
                    {event.bookingNote}
                  </p>
                </div>
              )}
            </div>

            {/* Custom Dropdown */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Select Package
              </label>
              <div className="relative z-20">
                <CustomDropdown
                  icon={RiTicketLine}
                  placeholder="Choose your seat..."
                  options={event.seatingCategories.map((cat) => cat.name)}
                  value={seatType}
                  onChange={(val) => setSeatType(val)}
                />
              </div>

              {selectedCategory.name && (
                // FIX #8: Upgrade "Select Package" card for F1 mode
                <div
                  className={`mt-4 rounded-xl p-4 shadow-sm animate-fadeIn border transition-colors duration-300 ${
                    isF1ModeActive
                      ? "bg-gradient-to-br from-[#151515] to-[#0d0d0f] border-red-500/20"
                      : "bg-gradient-to-br from-gray-50 to-white border-indigo-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      {/* FIX #8: Package labels for F1 mode */}
                      <p
                        className={`text-xs uppercase font-bold tracking-wider ${
                          isF1ModeActive ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        Selected Package
                      </p>
                      <p
                        className={`text-base font-bold ${
                          isF1ModeActive ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {selectedCategory.name}
                      </p>
                      {/* FIX #8: Package price for F1 mode */}
                      <p
                        className={`text-xl font-bold mt-1 ${
                          isF1ModeActive ? "text-red-400" : "text-[#4aa5f4]"
                        }`}
                      >
                        ₹{selectedCategory.price}
                      </p>
                    </div>

                    <div className="text-right">
                      <p
                        className={`text-xs uppercase font-bold tracking-wider ${
                          isF1ModeActive ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {event.ticketType === "pdf"
                          ? "Pages Available"
                          : "Availability"}
                      </p>
                      <p
                        className={`text-sm font-semibold ${
                          selectedCategory.ticketsAvailable < 10
                            ? "text-red-500"
                            : "text-green-600"
                        }`}
                      >
                        {event.ticketType === "pdf"
                          ? `${selectedCategory.ticketsAvailable} Pages`
                          : `${selectedCategory.ticketsAvailable} Seats Left`}
                      </p>
                    </div>
                  </div>

                  {/* FIX #8: Add F1 chip inside selected package card */}
                  {isF1ModeActive && (
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-red-600/15 border border-red-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-300">
                      F1 Theme Active
                    </div>
                  )}

                  {selectedCategory.description && (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <p
                        className={`text-xs uppercase font-bold tracking-wider mb-1 ${
                          isF1ModeActive ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        Package Details
                      </p>
                      <p
                        className={`text-sm leading-relaxed ${
                          isF1ModeActive ? "text-gray-300" : "text-gray-600"
                        }`}
                      >
                        {selectedCategory.description}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* FIX #9: Insert Stadium Map block between Select Package and Guest Counter */}
            {event.stadiumMapUrl && (
              <div
                className={`rounded-xl border overflow-hidden transition-colors duration-300 ${
                  isF1ModeActive
                    ? "bg-[#121212] border-red-500/20"
                    : "bg-white border-gray-200"
                }`}
              >
                <div
                  className={`flex items-center justify-between px-4 py-3 border-b ${
                    isF1ModeActive ? "border-red-500/10" : "border-gray-100"
                  }`}
                >
                  <div>
                    <h4
                      className={`text-sm font-bold ${
                        isF1ModeActive ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Stadium Map
                    </h4>
                    <p
                      className={`text-xs ${
                        isF1ModeActive ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      Check seating layout before booking
                    </p>
                  </div>

                  <a
                    href={event.stadiumMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`text-xs font-semibold ${
                      isF1ModeActive
                        ? "text-red-300 hover:text-red-200"
                        : "text-blue-600 hover:text-blue-700"
                    }`}
                  >
                    Open Full Map
                  </a>
                </div>

                <div className="p-3">
                  <div className="overflow-hidden rounded-lg border border-black/5 bg-black/5">
                    <img
                      src={event.stadiumMapUrl}
                      alt={`${event.eventName} stadium map`}
                      className="w-full h-auto max-h-[340px] object-contain"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* FIX #10: Upgrade guest counter for F1 mode */}
            <div
              className={`rounded-xl p-4 sm:p-6 border space-y-4 transition-colors duration-300 ${
                isF1ModeActive
                  ? "bg-[#121212] border-red-500/15"
                  : "bg-gray-50 border-gray-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2 sm:gap-8">
                <span
                  className={`font-medium text-sm sm:text-base ${
                    isF1ModeActive ? "text-gray-200" : "text-gray-700"
                  }`}
                >
                  Adults
                </span>
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    onClick={() => setAdultCount(Math.max(1, adultCount - 1))}
                    className="w-8 h-8 flex items-center justify-center bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-100 transition shadow-sm"
                  >
                    <HiMinus size={12} />
                  </button>
                  <span
                    className={`w-6 text-center font-bold text-sm sm:text-base ${
                      isF1ModeActive ? "text-white" : "text-gray-800"
                    }`}
                  >
                    {adultCount}
                  </span>
                  {/* FIX #10: Change plus buttons for F1 */}
                  <button
                    onClick={() => setAdultCount(adultCount + 1)}
                    className={`w-8 h-8 flex items-center justify-center text-white rounded-lg transition shadow-sm ${
                      isF1ModeActive
                        ? "bg-red-600 hover:bg-red-500"
                        : "bg-[#4aa5f4] hover:bg-blue-500"
                    }`}
                  >
                    <HiPlus size={12} />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:gap-8">
                <span
                  className={`font-medium text-sm sm:text-base ${
                    isF1ModeActive ? "text-gray-200" : "text-gray-700"
                  }`}
                >
                  Children{" "}
                  <span className="text-xs text-gray-500">(&lt; 5 yrs)</span>
                </span>
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    onClick={() => setChildCount(Math.max(0, childCount - 1))}
                    className="w-8 h-8 flex items-center justify-center bg-white border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-100 transition shadow-sm"
                  >
                    <HiMinus size={12} />
                  </button>
                  <span
                    className={`w-6 text-center font-bold text-sm sm:text-base ${
                      isF1ModeActive ? "text-white" : "text-gray-800"
                    }`}
                  >
                    {childCount}
                  </span>
                  <button
                    onClick={() => setChildCount(childCount + 1)}
                    className={`w-8 h-8 flex items-center justify-center text-white rounded-lg transition shadow-sm ${
                      isF1ModeActive
                        ? "bg-red-600 hover:bg-red-500"
                        : "bg-[#4aa5f4] hover:bg-blue-500"
                    }`}
                  >
                    <HiPlus size={12} />
                  </button>
                </div>
              </div>
            </div>

            {/* FIX #11: Upgrade total amount section + buttons */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p
                  className={`text-sm ${
                    isF1ModeActive ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Total Amount
                </p>
                <p
                  className={`text-3xl font-bold ${
                    isF1ModeActive ? "text-white" : "text-gray-900"
                  }`}
                >
                  ₹{totalAmount.toFixed(2)}
                </p>
              </div>

              {/* BUTTON GROUP */}
              <div className="flex items-center gap-3 w-full sm:w-auto">
                {cartTicketId === event._id ? (
                  <button
                    onClick={() => navigate("/cart")}
                    className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition w-full sm:w-auto shadow-lg"
                  >
                    Go to Cart
                  </button>
                ) : (
                  <>
                    {/* ADD TO CART BUTTON */}
                    <button
                      onClick={() => handleAddToCart(false)}
                      disabled={selectedCategory.ticketsAvailable === 0}
                      className={`px-6 py-3 rounded-xl font-bold transition flex-1 sm:flex-none shadow-md ${
                        selectedCategory.ticketsAvailable === 0
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : isF1ModeActive
                            ? "bg-transparent text-red-300 border-2 border-red-500 hover:bg-red-500/10"
                            : "bg-white text-[#4aa5f4] border-2 border-[#4aa5f4] hover:bg-blue-50"
                      }`}
                    >
                      Add to Cart
                    </button>

                    {/* DIRECT BOOK BUTTON */}
                    <button
                      onClick={() => handleAddToCart(true)}
                      disabled={selectedCategory.ticketsAvailable === 0}
                      className={`px-8 py-3 rounded-xl font-bold text-white transition flex-1 sm:flex-none shadow-lg ${
                        selectedCategory.ticketsAvailable === 0
                          ? "bg-gray-400 cursor-not-allowed"
                          : isF1ModeActive
                            ? "bg-gradient-to-r from-red-600 via-red-500 to-orange-500 hover:opacity-90 active:scale-95"
                            : "bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] hover:opacity-90 active:scale-95"
                      }`}
                    >
                      {selectedCategory.ticketsAvailable === 0
                        ? "Sold Out"
                        : "Book Now"}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Hotels List */}
        <div id="hotels-section" className="pt-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <h2
              className={`text-xl font-bold ${isF1ModeActive ? "text-white" : "text-gray-900"}`}
            >
              Nearby Stays{" "}
              <span
                className={`text-base font-normal ${isF1ModeActive ? "text-gray-400" : "text-gray-400"}`}
              >
                - Find your perfect accommodation
              </span>
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition ${
                  isF1ModeActive
                    ? "bg-[#151515] border border-red-500/20 text-gray-300 hover:bg-[#1a1a1a]"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                Sort By <IoChevronDown />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {hotels.map((dbHotel) => {
              const hotel = mapHotelToUI(dbHotel);
              return (
                <div
                  key={hotel.id}
                  className={`rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow ${
                    isF1ModeActive
                      ? "bg-[#151515] border-red-500/10"
                      : "bg-white border-gray-100"
                  }`}
                >
                  <div className="w-full h-48 md:h-64 relative overflow-hidden">
                    <img
                      src={hotel.mainImage}
                      alt={hotel.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#ff5c97] text-white text-[10px] font-bold px-2 py-1 rounded">
                      {hotel.hotelCategory}
                    </span>
                  </div>
                  <div className="p-4 md:p-6">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <IoStar className="text-yellow-500 text-2xl" />
                          <span className="text-2xl font-extrabold text-yellow-500">
                            {hotel.hotelCategory}
                          </span>
                        </div>

                        <h3
                          className={`text-sm md:text-base font-semibold ${
                            isF1ModeActive ? "text-white" : "text-gray-700"
                          }`}
                        >
                          {hotel.name}
                        </h3>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span
                          className={`text-xs ${
                            isF1ModeActive ? "text-gray-400" : "text-gray-400"
                          }`}
                        >
                          Starts from{" "}
                        </span>
                        <span className="text-2xl font-bold text-green-500">
                          ₹{hotel.price}
                        </span>
                        <span
                          className={`text-sm ${
                            isF1ModeActive ? "text-gray-400" : "text-gray-400"
                          }`}
                        >
                          {" "}
                          / night
                        </span>
                      </div>
                    </div>

                    <p
                      className={`text-sm mb-4 ${
                        isF1ModeActive ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {hotel.location}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                      <button
                        className={`text-sm hover:underline flex items-center justify-center sm:justify-start gap-1 flex-1 sm:flex-none ${
                          isF1ModeActive ? "text-red-300" : "text-[#4aa5f4]"
                        }`}
                      >
                        <RiMapPin2Line size={14} /> Show on Map
                      </button>
                      <button
                        onClick={() => setSelectedHotelForModal(hotel)}
                        className={`px-6 py-2 text-sm font-semibold rounded-lg transition shadow-sm flex-1 sm:flex-none ${
                          isF1ModeActive
                            ? "bg-red-600 text-white hover:bg-red-700"
                            : "bg-gray-900 text-white hover:bg-black"
                        }`}
                      >
                        Select Room
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            {hotels.length === 0 && !loading && (
              <div
                className={`text-center py-10 ${
                  isF1ModeActive ? "text-gray-400" : "text-gray-500"
                }`}
              >
                No hotels found nearby.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODALS */}
      {selectedHotelForModal && (
        <RoomSelectionModal
          hotel={selectedHotelForModal}
          onClose={() => setSelectedHotelForModal(null)}
          onConfirm={handleAddHotelFromModal}
        />
      )}

      {showHotelRequirementModal && (
        <HotelRequirementModal
          eventName={event.eventName}
          onClose={() => setShowHotelRequirementModal(false)}
          onConfirm={() => {
            setShowHotelRequirementModal(false);
            // Scroll to hotels section
            document
              .querySelector('[id="hotels-section"]')
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      )}

      {showPDFTicketInfoModal && (
        <PDFTicketInfoModal
          eventName={event.eventName}
          totalPages={selectedCategory.ticketsAvailable || 0}
          onClose={() => setShowPDFTicketInfoModal(false)}
          onConfirm={() => {
            setShowPDFTicketInfoModal(false);
            proceedToAddTicketToCart();
          }}
        />
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleAuthModalLogin}
      />
    </div>
  );
};

export default EventDetails;

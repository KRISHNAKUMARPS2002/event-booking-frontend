// src/Components/EventDetails/EventDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { RiDeleteBin6Line, RiMapPin2Line, RiCloseLine } from "react-icons/ri";
import { IoStar, IoChevronDown, IoCheckmarkCircle } from "react-icons/io5";
import {
  FaWifi,
  FaSwimmer,
  FaTimes,
  FaUtensils,
  FaDumbbell,
  FaPlane,
  FaRoad,
} from "react-icons/fa";
import { HiMinus, HiPlus } from "react-icons/hi";

// --- MOCK DATA ---
const MOCK_EVENTS = [
  {
    _id: "1",
    eventName: "Coldplay Music of the Spheres",
    date: "September 22, 2026",
    location: "Wembley Stadium, London",
    mediaFiles: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    ],
    seatingCategories: [
      { name: "Normal", price: 49 },
      { name: "VIP", price: 150 },
      { name: "Platinum", price: 299 },
    ],
  },
  {
    _id: "2",
    eventName: "TechCrunch Disrupt 2026",
    date: "October 10, 2026",
    location: "Moscone Center, SF",
    mediaFiles: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    ],
    seatingCategories: [
      { name: "General", price: 299 },
      { name: "Investor", price: 599 },
    ],
  },
  {
    _id: "fallback",
    eventName: "Festival Lights",
    date: "December 12, 2026",
    location: "Abu Dhabi",
    mediaFiles: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
    ],
    seatingCategories: [
      { name: "Standard", price: 49 },
      { name: "Premium", price: 99 },
    ],
  },
];

const MOCK_HOTELS = [
  {
    id: "h1",
    name: "Lorem Ipsum Hotel Abu Dhabi",
    location: "Abu Dhabi, UAE",
    distance: "1.2 km from center",
    rating: 4.9,
    reviews: 332,
    price: 220,
    mainImage:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
    ],
    amenities: ["Free WiFi", "Breakfast included", "Pool", "Free Cancellation"],
    rooms: [
      {
        id: "r1",
        name: "Standard Room",
        price: 2498.77,
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
        type: "1 Night, 2 Guests",
      },
      {
        id: "r2",
        name: "Deluxe Suite",
        price: 4500.0,
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2070&auto=format&fit=crop",
        type: "1 Night, 2 Guests",
      },
    ],
  },
  {
    id: "h2",
    name: "Grand Royal Hotel",
    location: "Abu Dhabi, UAE",
    distance: "0.5 km from center",
    rating: 4.8,
    reviews: 120,
    price: 120,
    mainImage:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
    ],
    amenities: ["Free WiFi", "Gym", "Pool"],
    rooms: [
      {
        id: "r3",
        name: "King Room",
        price: 1500.5,
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2070&auto=format&fit=crop",
        type: "1 Night, 2 Guests",
      },
    ],
  },
  {
    id: "h3",
    name: "Seaside Resort & Spa",
    location: "Abu Dhabi, UAE",
    distance: "2.5 km from center",
    rating: 4.9,
    reviews: 332,
    price: 150,
    mainImage:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
    ],
    amenities: ["Free WiFi", "Breakfast included", "Pool", "Spa"],
    rooms: [
      {
        id: "r4",
        name: "Ocean View Room",
        price: 3200.0,
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
        type: "1 Night, 2 Guests",
      },
      {
        id: "r5",
        name: "Presidential Suite",
        price: 5500.0,
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2070&auto=format&fit=crop",
        type: "1 Night, 2 Guests",
      },
    ],
  },
];

// --- ROOM SELECTION MODAL COMPONENT ---
const RoomSelectionModal = ({ hotel, onClose, onConfirm }) => {
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  if (!hotel) return null;

  const selectedRoom = hotel.rooms.find((r) => r.id === selectedRoomId);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-5xl h-[95vh] sm:h-[90vh] rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slideUp">
        {/* --- Header --- */}
        <div className="flex justify-between items-start p-6 border-b border-gray-100 bg-white z-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{hotel.name}</h2>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <span>{hotel.location}</span>
              <span className="text-[#4aa5f4] cursor-pointer hover:underline">
                Show on map
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-200 transition cursor-pointer"
          >
            <RiCloseLine size={24} />
          </button>
        </div>

        {/* --- Scrollable Content --- */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[300px] md:h-[400px] mb-8 flex-shrink-0">
            <div className="md:col-span-3 h-full relative">
              <img
                src={hotel.mainImage}
                className="w-full h-full object-cover rounded-xl shadow-sm"
                alt="Main"
              />
            </div>
            <div className="hidden md:flex flex-col gap-4 h-full">
              {hotel.gallery.slice(0, 2).map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-full h-1/2 object-cover rounded-xl shadow-sm"
                  alt="Gallery"
                />
              ))}
              <div className="relative h-1/2">
                <img
                  src={hotel.gallery[2] || hotel.mainImage}
                  className="w-full h-full object-cover rounded-xl shadow-sm"
                  alt="Gallery"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl">
                  <span className="text-white font-bold text-sm">
                    +5 Photos
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Info Section (Services & Nearby) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 p-6 rounded-2xl mb-8 border border-gray-100 mt-5">
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Popular services</h4>
              <div className="grid grid-cols-2 gap-3">
                {hotel.amenities.map((am, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>{" "}
                    {am}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">What's nearby</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2 text-gray-600">
                    <FaDumbbell /> Gym
                  </span>{" "}
                  <span className="text-gray-400">200 m</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2 text-gray-600">
                    <FaRoad /> Highway
                  </span>{" "}
                  <span className="text-gray-400">100 m</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2 text-gray-600">
                    <FaPlane /> Airport
                  </span>{" "}
                  <span className="text-gray-400">10 km</span>
                </div>
              </div>
            </div>
          </div>

          {/* Room Selection */}
          <div className="mb-20">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Standard Rooms
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {hotel.rooms.map((room) => (
                <div
                  key={room.id}
                  className={`border rounded-2xl p-4 transition-all duration-300 cursor-pointer ${
                    selectedRoomId === room.id
                      ? "border-[#4aa5f4] bg-blue-50/30 ring-1 ring-[#4aa5f4]"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedRoomId(room.id)}
                >
                  <div className="flex gap-4">
                    <img
                      src={room.image}
                      className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg flex-shrink-0"
                      alt={room.name}
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">
                          {room.name}
                        </h4>
                        <p className="text-xs text-gray-500">{room.type}</p>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-2">
                        {["Double bed", "Free WiFi"].map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col justify-between items-end">
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          ₹{room.price.toFixed(2)}
                        </p>
                        <p className="text-[10px] text-gray-400">per night</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRoomId(room.id);
                        }}
                        className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                          selectedRoomId === room.id
                            ? "bg-[#4aa5f4] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {selectedRoomId === room.id ? "Selected" : "Select"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- Footer Sticky Bar --- */}
        <div className="p-4 sm:p-6 border-t border-gray-200 bg-white flex justify-between items-center">
          {selectedRoom ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:block">
                <img
                  src={selectedRoom.image}
                  className="w-12 h-12 rounded-lg object-cover"
                  alt=""
                />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">
                  {selectedRoom.name}
                </p>
                <p className="text-xs text-green-600 font-medium">
                  ₹{selectedRoom.price.toFixed(2)} / night
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500">Select a room to continue</p>
          )}

          <button
            disabled={!selectedRoomId}
            onClick={() => onConfirm(hotel, selectedRoom)}
            className={`px-8 py-3 rounded-xl font-bold text-white transition-all shadow-lg ${
              selectedRoomId
                ? "bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] hover:opacity-90"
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

// --- MAIN PAGE COMPONENT ---
const EventDetails = () => {
  const navigate = useNavigate();
  const { id: eventId } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seatType, setSeatType] = useState("");
  const [adultCount, setAdultCount] = useState(1);
  const [childCount, setChildCount] = useState(0);

  // Modal State
  const [selectedHotelForModal, setSelectedHotelForModal] = useState(null);

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || { ticket: null, hotels: [] },
  );

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      let foundEvent = MOCK_EVENTS.find((e) => e._id === eventId);
      if (!foundEvent) foundEvent = MOCK_EVENTS[2];
      setEvent(foundEvent);
      if (foundEvent.seatingCategories?.length > 0)
        setSeatType(foundEvent.seatingCategories[0].name);
      setLoading(false);
    }, 500);
  }, [eventId]);

  const selectedCategory =
    event?.seatingCategories.find((c) => c.name === seatType) || {};
  const pricePerPerson = selectedCategory.price || 0;
  const totalAmount = (adultCount + childCount) * pricePerPerson;

  // Handlers
  const handleAddToCart = () => {
    const newCart = {
      ticket: {
        _id: event._id,
        eventName: event.eventName,
        image: event.mediaFiles[0],
        seatType,
        adults: adultCount,
        children: childCount,
        pricePerTicket: pricePerPerson,
        total: totalAmount,
      },
      hotels: [],
    };
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    alert("Ticket added!");
  };

  const handleAddHotelFromModal = (hotel, room) => {
    if (!cart.ticket) {
      setSelectedHotelForModal(null);
      return alert("Please add a ticket first.");
    }

    const hotelToAdd = {
      ...hotel,
      selectedRoom: room.name,
      price: room.price,
      image: room.image,
    };

    const newCart = { ...cart, hotels: [...cart.hotels, hotelToAdd] };
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));

    setSelectedHotelForModal(null); // Close modal
    alert(`${room.name} added to cart!`);
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      {/* Hero Section - Full Height Image */}
      <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
        <img
          src={event.mediaFiles[0]}
          alt={event.eventName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-8">
          <h1 className="text-3xl md:text-3xl lg:text-4xl font-bold text-white uppercase tracking-wide drop-shadow-lg leading-tight">
            {event.eventName}
          </h1>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10 space-y-12 pt-8">
        {/* Booking Card - Below Hero Image */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col md:flex-row gap-8 relative z-20">
          <div className="w-full md:w-56 h-48 md:h-56 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100 shadow-lg">
            <img
              src={event.mediaFiles[0]}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-6">
            {/* Seat Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Seat Type
              </label>
              <div className="relative">
                <select
                  value={seatType}
                  onChange={(e) => setSeatType(e.target.value)}
                  className="appearance-none w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#4aa5f4] focus:border-transparent outline-none bg-white cursor-pointer"
                >
                  {event.seatingCategories.map((cat) => (
                    <option key={cat.name} value={cat.name}>
                      {cat.name} - ₹{cat.price}
                    </option>
                  ))}
                </select>
                <IoChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            </div>

            {/* Guest Counter Section */}
            <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-100 space-y-4">
              {/* Adult Row */}
              <div className="flex items-center justify-between gap-2 sm:gap-8">
                <span className="text-gray-700 font-medium text-sm sm:text-base">
                  Adults
                </span>

                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    onClick={() => setAdultCount(Math.max(1, adultCount - 1))}
                    className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm"
                  >
                    <HiMinus size={12} />
                  </button>
                  <span className="w-6 text-center font-bold text-gray-800 text-sm sm:text-base">
                    {adultCount}
                  </span>
                  <button
                    onClick={() => setAdultCount(adultCount + 1)}
                    className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm"
                  >
                    <HiPlus size={12} />
                  </button>
                  <button
                    onClick={() => setAdultCount(1)}
                    className="text-gray-400 hover:text-red-500 ml-1 sm:ml-2 p-1"
                  >
                    <RiDeleteBin6Line size={18} />
                  </button>
                </div>
              </div>

              {/* Child Row */}
              <div className="flex items-center justify-between gap-2 sm:gap-8">
                <span className="text-gray-700 font-medium text-sm sm:text-base">
                  Children{" "}
                  <span className="text-xs text-gray-500 block sm:inline">
                    (&lt; 5 yrs)
                  </span>
                </span>

                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    onClick={() => setChildCount(Math.max(0, childCount - 1))}
                    className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm"
                  >
                    <HiMinus size={12} />
                  </button>
                  <span className="w-6 text-center font-bold text-gray-800 text-sm sm:text-base">
                    {childCount}
                  </span>
                  <button
                    onClick={() => setChildCount(childCount + 1)}
                    className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#4aa5f4] text-white rounded hover:bg-blue-500 transition shadow-sm"
                  >
                    <HiPlus size={12} />
                  </button>
                  <button
                    onClick={() => setChildCount(0)}
                    className="text-gray-400 hover:text-red-500 ml-1 sm:ml-2 p-1"
                  >
                    <RiDeleteBin6Line size={18} />
                  </button>
                </div>
              </div>

              <p className="text-[10px] sm:text-xs text-gray-400">
                Free entry for children below 5 years
              </p>
            </div>

            {/* Total & Button */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="text-2xl font-bold text-gray-900">
                  ₹{totalAmount.toFixed(2)}
                </p>
                <p className="text-[10px] text-gray-400">
                  (Price excludes 5% VAT)
                </p>
              </div>
              {cart.ticket && cart.ticket._id === event._id ? (
                <button
                  onClick={() => navigate("/cart")}
                  className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition w-full sm:w-auto shadow-lg"
                >
                  Go to Cart
                </button>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition w-full sm:w-auto shadow-lg"
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Hotels List */}
        <div className="pt-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <h2 className="text-xl font-bold text-gray-900">
              Nearby Stays{" "}
              <span className="text-gray-400 text-base font-normal">
                - Find your perfect accommodation
              </span>
            </h2>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {["Sort By", "Hotel", "Location"].map((filter) => (
                <button
                  key={filter}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-600 hover:bg-gray-50 transition"
                >
                  {filter} <IoChevronDown />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {MOCK_HOTELS.map((hotel) => (
              <div
                key={hotel.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Hotel Image - Full Width */}
                <div className="w-full h-48 md:h-64 relative overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#ff5c97] text-white text-[10px] font-bold px-2 py-1 rounded">
                    Top Rated
                  </span>
                </div>

                {/* Hotel Details - Below Image */}
                <div className="p-4 md:p-6">
                  {/* Header with Title and Price */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {hotel.name}
                    </h3>
                    <div className="text-right flex-shrink-0">
                      <span className="text-2xl font-bold text-green-500">
                        ₹{hotel.price}
                      </span>
                      <span className="text-gray-400 text-sm"> / night</span>
                    </div>
                  </div>

                  {/* Rating and Reviews */}
                  <div className="flex items-center gap-2 mb-2">
                    <IoStar className="text-[#8B5CF6]" />
                    <span className="font-bold text-[#8B5CF6]">
                      {hotel.rating}
                    </span>
                    <span className="text-gray-400 text-sm">
                      ({hotel.reviews} Reviews)
                    </span>
                  </div>

                  {/* Distance */}
                  <p className="text-gray-500 text-sm mb-4">{hotel.distance}</p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {hotel.amenities.map((am, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded flex items-center gap-1"
                      >
                        {am}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                    <button className="text-[#4aa5f4] text-sm hover:underline flex items-center justify-center sm:justify-start gap-1 flex-1 sm:flex-none">
                      <RiMapPin2Line size={14} /> Show on Map
                    </button>
                    <button
                      onClick={() => setSelectedHotelForModal(hotel)}
                      className="px-6 py-2 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-black transition shadow-sm flex-1 sm:flex-none"
                    >
                      Select Room
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- RENDER MODAL --- */}
      {selectedHotelForModal && (
        <RoomSelectionModal
          hotel={selectedHotelForModal}
          onClose={() => setSelectedHotelForModal(null)}
          onConfirm={handleAddHotelFromModal}
        />
      )}
    </div>
  );
};

export default EventDetails;

// src/Components/AllEvents/AllEvents.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import { MdConfirmationNumber } from "react-icons/md";
import { IoHeart, IoHeartOutline } from "react-icons/io5";

// --- MOCK DATA ---
const MOCK_EVENTS = [
  {
    _id: "1",
    eventName: "Coldplay Music of the Spheres",
    date: "September 22, 2026",
    location: "Wembley Stadium, London",
    time: "08:00 PM - 11:00 PM",
    price: 150,
    mediaFiles: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    ],
    isTrending: true,
  },
  {
    _id: "2",
    eventName: "TechCrunch Disrupt 2026",
    date: "October 10, 2026",
    location: "Moscone Center, SF",
    time: "09:00 AM - 06:00 PM",
    price: 299,
    mediaFiles: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    ],
    isTrending: false,
  },
  {
    _id: "3",
    eventName: "International Food & Wine",
    date: "November 05, 2026",
    location: "Central Park, NY",
    time: "11:00 AM - 04:00 PM",
    price: 75,
    mediaFiles: [
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop",
    ],
    isTrending: true,
  },
  {
    _id: "4",
    eventName: "Neon Lights Festival",
    date: "December 12, 2026",
    location: "Marina Bay, Singapore",
    time: "06:00 PM - 02:00 AM",
    price: 120,
    mediaFiles: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
    ],
    isTrending: true,
  },
  {
    _id: "5",
    eventName: "Future AI Summit",
    date: "January 15, 2027",
    location: "Dubai World Trade Centre",
    time: "09:00 AM - 05:00 PM",
    price: 450,
    mediaFiles: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    ],
    isTrending: false,
  },
  {
    _id: "6",
    eventName: "Tomorrowland Winter",
    date: "March 18, 2027",
    location: "Alpe d'Huez, France",
    time: "12:00 PM - 12:00 AM",
    price: 300,
    mediaFiles: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    ],
    isTrending: true,
  },
  {
    _id: "7",
    eventName: "Grand Prix 2027",
    date: "April 04, 2027",
    location: "Yas Marina Circuit",
    time: "03:00 PM - 07:00 PM",
    price: 500,
    mediaFiles: [
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=2070&auto=format&fit=crop",
    ],
    isTrending: true,
  },
  {
    _id: "8",
    eventName: "Comic Con International",
    date: "July 22, 2027",
    location: "San Diego Convention",
    time: "10:00 AM - 08:00 PM",
    price: 85,
    mediaFiles: [
      "https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=2080&auto=format&fit=crop",
    ],
    isTrending: false,
  },
  {
    _id: "9",
    eventName: "Jazz in the Park",
    date: "August 14, 2027",
    location: "Hyde Park, London",
    time: "05:00 PM - 10:00 PM",
    price: 40,
    mediaFiles: [
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2032&auto=format&fit=crop",
    ],
    isTrending: false,
  },
];

// --- SKELETON LOADER ---
const EventSkeleton = () => {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg bg-gray-200 animate-pulse h-[500px]">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
      <div className="absolute bottom-0 w-full h-32 bg-gray-300"></div>
      <div className="absolute bottom-36 left-5 h-8 w-3/4 bg-gray-300 rounded"></div>
      <div className="absolute bottom-48 left-5 h-4 w-1/2 bg-gray-300 rounded"></div>
    </div>
  );
};

const AllEvents = () => {
  const navigate = useNavigate();
  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState([]);

  // Simulate Fetching Data
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setEventsData(MOCK_EVENTS);
      setLoading(false);
    }, 1500); // 1.5s fake delay
  }, []);

  const toggleWishlist = (id) => {
    if (wishlistIds.includes(id)) {
      setWishlistIds(wishlistIds.filter((item) => item !== id));
    } else {
      setWishlistIds([...wishlistIds, id]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans">
      {/* Shimmer Animation */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 md:px-0">
        {/* Page Header */}
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Popular Events
          </h2>
          <p className="text-gray-500 mt-2">
            Discover the most trending events happening around you.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 9 }).map((_, index) => (
                <EventSkeleton key={index} />
              ))
            : eventsData.map((event) => (
                <article
                  key={event._id}
                  className="relative group rounded-2xl overflow-hidden shadow-lg bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Image Section */}
                  <div className="relative h-[450px] w-full overflow-hidden">
                    <img
                      src={event.mediaFiles[0]}
                      alt={event.eventName}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* Top Badge & Heart */}
                    <div className="absolute top-4 left-0 right-4 flex justify-between items-start z-10">
                      {event.isTrending ? (
                        <span className="bg-white text-yellow-600 px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm rounded-r-lg">
                          Trending
                        </span>
                      ) : (
                        <div></div>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(event._id);
                        }}
                        className="bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:text-red-500 hover:bg-white transition-all duration-300 cursor-pointer"
                      >
                        {wishlistIds.includes(event._id) ? (
                          <IoHeart size={24} className="text-red-500" />
                        ) : (
                          <IoHeartOutline size={24} />
                        )}
                      </button>
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute bottom-24 left-5 right-5 text-white pb-4 z-10">
                      <h3 className="text-2xl font-bold mb-1 leading-tight drop-shadow-md">
                        {event.eventName}
                      </h3>
                      <p className="text-gray-300 text-sm font-medium">
                        {event.date}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 w-full bg-[#3b1c6e] p-4 flex justify-between items-center z-20">
                    <div className="text-white space-y-1">
                      <div className="flex items-center gap-1.5 text-[13px] opacity-90">
                        <HiOutlineLocationMarker
                          className="text-purple-300 shrink-0"
                          size={16}
                        />
                        <span className="truncate max-w-[140px]">
                          {event.location}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[13px] opacity-90">
                        <HiOutlineClock
                          className="text-purple-300 shrink-0"
                          size={16}
                        />
                        <span>{event.time.split(" - ")[0]}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[13px] opacity-90">
                        <MdConfirmationNumber
                          className="text-purple-300 shrink-0"
                          size={16}
                        />
                        <span>
                          From{" "}
                          <span className="font-bold text-white">
                            ${event.price}
                          </span>
                        </span>
                      </div>
                    </div>

                    <button
                      className="bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:brightness-110 transition-all cursor-pointer whitespace-nowrap transform active:scale-95"
                      onClick={() => navigate(`/event-details/${event._id}`)}
                    >
                      Book Now
                    </button>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </div>
  );
};

export default AllEvents;

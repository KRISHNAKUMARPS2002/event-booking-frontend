// src/Components/AllEvents/AllEvents.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import { MdConfirmationNumber } from "react-icons/md";
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { useAuth } from "../../context/AuthContext";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// --- SKELETON LOADER  ---
const EventSkeleton = () => {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg bg-gray-200 animate-pulse h-[450px]">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
      <div className="absolute bottom-0 w-full h-32 bg-gray-300"></div>
      <div className="absolute bottom-36 left-5 h-8 w-3/4 bg-gray-300 rounded"></div>
      <div className="absolute bottom-48 left-5 h-4 w-1/2 bg-gray-300 rounded"></div>
    </div>
  );
};

const AllEvents = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wishlistIds, setWishlistIds] = useState([]);

  // --- FETCH ALL EVENTS ---
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/events/all-events`);

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const result = await response.json();

        if (result.success) {
          setEventsData(result.data);
        } else {
          setError("Failed to load events data");
        }
      } catch (err) {
        console.error("Error fetching events:", err);
        setError(err.message);
      } finally {
        setTimeout(() => setLoading(false), 500);
      }
    };

    fetchEvents();
  }, []);

  // --- FETCH USER'S WISHLIST ---
  useEffect(() => {
    if (user?.email) {
      axios
        .get(`${API_BASE_URL}/api/wishlist/${user.email}`)
        .then((res) => {
          if (res.data.success) {
            const ids = res.data.data.map((item) =>
              item.eventId._id ? item.eventId._id : item.eventId,
            );
            setWishlistIds(ids);
          }
        })
        .catch((err) => console.error("Error fetching wishlist IDs:", err));
    } else {
      setWishlistIds([]);
    }
  }, [user]);

  // --- TOGGLE WISHLIST ACTION ---
  const handleToggleWishlist = async (e, eventId) => {
    e.stopPropagation();

    if (!user?.email) {
      alert("Please log in to add events to your wishlist.");
      navigate("/login");
      return;
    }

    try {
      const res = await axios.post(`${API_BASE_URL}/api/wishlist/toggle`, {
        userEmail: user.email,
        eventId: eventId,
      });

      if (res.data.success) {
        if (res.data.wishlisted) {
          setWishlistIds((prev) => [...prev, eventId]);
        } else {
          setWishlistIds((prev) => prev.filter((id) => id !== eventId));
        }
      }
    } catch (error) {
      console.error("Error toggling wishlist:", error);
    }
  };

  const getStartingPrice = (seatingCategories) => {
    if (!seatingCategories || seatingCategories.length === 0) return 0;
    const prices = seatingCategories.map((cat) => cat.price);
    return Math.min(...prices);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans">
      {/* Shimmer Animation Style */}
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

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-20">
            <p className="text-red-500 font-bold text-lg">Oops! {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 text-blue-500 underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && eventsData.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              No events found at the moment.
            </p>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <EventSkeleton key={index} />
              ))
            : eventsData.map((event) => {
                const startingPrice = getStartingPrice(event.seatingCategories);
                const isFavorited = wishlistIds.includes(event._id);

                return (
                  <article
                    key={event._id}
                    className="relative group rounded-2xl overflow-hidden shadow-lg bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                    onClick={() => navigate(`/event-details/${event._id}`)}
                  >
                    {/* Image Section */}
                    <div className="relative h-[450px] w-full overflow-hidden">
                      <img
                        src={
                          event.mediaFiles?.[0] ||
                          "https://via.placeholder.com/400x600?text=No+Image"
                        }
                        alt={event.eventName}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                      {/* Top Badge & Heart */}
                      <div className="absolute top-4 left-0 right-4 flex justify-between items-start z-10">
                        {event.isPopular ? (
                          <span className="bg-white text-yellow-600 px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm rounded-r-lg">
                            Trending
                          </span>
                        ) : (
                          <span className="bg-black/30 backdrop-blur-md text-white px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm rounded-r-lg">
                            {event.eventCategory}
                          </span>
                        )}

                        <button
                          onClick={(e) => handleToggleWishlist(e, event._id)}
                          className="bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:text-red-500 hover:bg-white transition-all duration-300 cursor-pointer shadow-sm"
                        >
                          {isFavorited ? (
                            <IoHeart size={24} className="text-red-500" />
                          ) : (
                            <IoHeartOutline size={24} />
                          )}
                        </button>
                      </div>

                      {/* Content Overlay */}
                      <div className="absolute bottom-24 left-5 right-5 text-white pb-4 z-10">
                        <h3 className="text-2xl font-bold mb-1 leading-tight drop-shadow-md line-clamp-2">
                          {event.eventName}
                        </h3>
                        <p className="text-gray-300 text-sm font-medium">
                          {event.date}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Info Bar */}
                    <div className="absolute bottom-0 w-full bg-[#3b1c6e] p-4 flex justify-between items-center z-20">
                      <div className="text-white space-y-1 overflow-hidden">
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
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[13px] opacity-90">
                          <MdConfirmationNumber
                            className="text-purple-300 shrink-0"
                            size={16}
                          />
                          <span>
                            From{" "}
                            <span className="font-bold text-white">
                              ₹{startingPrice}
                            </span>
                          </span>
                        </div>
                      </div>

                      <button
                        className="bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:brightness-110 transition-all cursor-pointer whitespace-nowrap transform active:scale-95"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/event-details/${event._id}`);
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  </article>
                );
              })}
        </div>
      </div>
    </div>
  );
};

export default AllEvents;

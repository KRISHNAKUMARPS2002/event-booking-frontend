// src/Components/UpcomingEvents/UpcomingEvents.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// --- SKELETON LOADER ---
const UpcomingSkeleton = () => {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg bg-gray-200 animate-pulse h-[450px]">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
      <div className="absolute bottom-0 w-full h-24 bg-gray-300"></div>
      <div className="absolute top-16 left-6 h-8 w-3/4 bg-gray-300 rounded"></div>
      <div className="absolute top-28 left-6 h-5 w-1/2 bg-gray-300 rounded"></div>
    </div>
  );
};

function UpcomingEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/api/events/all-events`);
        if (res.data.success) {
          const sortedEvents = res.data.data
            .filter(
              (event) =>
                new Date(event.date) >=
                new Date(new Date().setHours(0, 0, 0, 0)),
            )
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, 6);

          setEvents(sortedEvents);
        }
      } catch (error) {
        console.error("Error fetching upcoming events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingEvents();
  }, []);

  // --- HELPER: Calculate Days Remaining ---
  const calculateDaysRemaining = (eventDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(eventDate);

    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "EVENT PASSED";
    if (diffDays === 0) return "HAPPENING TODAY";
    if (diffDays === 1) return "1 DAY REMAINING";
    return `${diffDays} DAYS REMAINING`;
  };

  const getTotalAvailableTickets = (categories) => {
    if (!categories || categories.length === 0) return 0;
    return categories.reduce(
      (sum, cat) => sum + (cat.ticketsAvailable || 0),
      0,
    );
  };

  return (
    <section className="min-h-screen bg-white py-12 font-sans">
      {/* Shimmer Style */}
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
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
          <button
            className="text-purple-500 font-semibold hover:underline"
            onClick={() => navigate("/allevents")}
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <UpcomingSkeleton key={index} />
            ))
          ) : events.length === 0 ? (
            <div className="col-span-full py-12 text-center text-gray-500">
              No upcoming events found.
            </div>
          ) : (
            events.map((event) => {
              const availableTickets = getTotalAvailableTickets(
                event.seatingCategories,
              );

              return (
                <article
                  key={event._id}
                  onClick={() => navigate(`/event-details/${event._id}`)}
                  className="relative rounded-2xl overflow-hidden shadow-lg bg-white group hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  {/* --- Image Section --- */}
                  <div className="relative h-[450px] w-full">
                    <img
                      src={
                        event.mediaFiles?.[0] ||
                        "https://via.placeholder.com/400x600?text=No+Image"
                      }
                      alt={event.eventName}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Gradient Overlays */}
                    <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
                    <div className="absolute inset-0 bg-purple-900/10 mix-blend-overlay" />

                    {/* --- Top Left Badge (Days Remaining) --- */}
                    <div className="absolute top-6 left-0 bg-white px-3 py-1 shadow-md rounded-r-lg z-10">
                      <span className="text-[#F59E0B] text-xs font-bold tracking-wide uppercase">
                        {calculateDaysRemaining(event.date)}
                      </span>
                    </div>

                    {/* --- Title & Date (Top Area) --- */}
                    <div className="absolute top-16 left-6 pr-6 text-white z-10">
                      <h3 className="text-3xl font-bold leading-tight mb-1 drop-shadow-md line-clamp-2">
                        {event.eventName}
                      </h3>
                      <p className="text-lg font-medium opacity-90 drop-shadow-sm">
                        {event.date}
                      </p>
                    </div>
                  </div>

                  {/* --- Bottom Info Bar (Gradient) --- */}
                  <div className="absolute bottom-0 w-full bg-gradient-to-r from-[#4c5ba8] to-[#9d4edd] px-5 py-4 flex justify-between items-center z-20">
                    <div className="text-white space-y-1.5 overflow-hidden pr-2">
                      {/* Location */}
                      <div className="flex items-center gap-2 text-[13px] font-medium opacity-95">
                        <HiOutlineLocationMarker
                          className="shrink-0"
                          size={16}
                        />
                        <span className="truncate">{event.location}</span>
                      </div>

                      {/* Time */}
                      <div className="flex items-center gap-2 text-[13px] font-medium opacity-95">
                        <HiOutlineClock className="shrink-0" size={16} />
                        <span>{event.time}</span>
                      </div>
                    </div>

                    {/* Tickets Available Badge */}
                    <div className="bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:brightness-110 transition-all whitespace-nowrap shrink-0">
                      {availableTickets > 0
                        ? `${availableTickets} Left`
                        : "Sold Out"}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

export default UpcomingEvents;

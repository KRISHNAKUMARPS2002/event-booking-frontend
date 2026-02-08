// src/Components/PopularEvents/PopularEvents.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import { IoHeartOutline } from "react-icons/io5";
import { MdConfirmationNumber } from "react-icons/md";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// SKELETON LOADER COMPONENT
const EventSkeleton = () => {
  return (
    <article className="relative group rounded-2xl overflow-hidden shadow-lg bg-white">
      {/* Image Section Skeleton */}
      <div className="relative h-[400px] w-full bg-gray-200 animate-pulse overflow-hidden">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>

        {/* Placeholder shapes */}
        <div className="absolute top-4 left-4 w-20 h-6 bg-gray-300 rounded-md"></div>
        <div className="absolute top-4 right-4 w-10 h-10 bg-gray-300 rounded-full"></div>

        {/* Title & Date skeletons */}
        <div className="absolute bottom-24 left-5 right-5 space-y-2">
          <div className="h-8 bg-gray-300 rounded-md w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded-md w-1/2"></div>
        </div>
      </div>

      {/* Bottom Info Bar Skeleton */}
      <div className="absolute bottom-0 w-full bg-gray-200 p-4 flex justify-between items-center animate-pulse">
        <div className="flex-1 space-y-2">
          <div className="h-3 bg-gray-300 rounded-md w-3/4"></div>
          <div className="h-3 bg-gray-300 rounded-md w-2/3"></div>
          <div className="h-3 bg-gray-300 rounded-md w-1/2"></div>
        </div>

        {/* Button skeleton */}
        <div className="h-10 w-24 bg-gray-300 rounded-lg ml-4"></div>
      </div>
    </article>
  );
};

function PopularEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API_BASE_URL}/api/events/popular`)
      .then((res) => {
        setEvents(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-12 bg-gray-50">
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 md:px-0 py-4 md:py-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Popular Events
          </h2>
          <button
            className="text-purple-500 text-xl font-semibold hover:underline transition-all cursor-pointer"
            onClick={() => navigate("/allevents")}
          >
            Show All
          </button>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* loading */}
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <EventSkeleton key={index} />
              ))
            : events.map((event) => (
                <article
                  key={event._id}
                  className="relative group rounded-2xl overflow-hidden shadow-lg bg-white transition-transform hover:-translate-y-1 animate-fadeIn"
                >
                  {/* Image Section */}
                  <div className="relative h-[500px] w-full overflow-hidden">
                    <img
                      src={event.mediaFiles?.[0] || "/assets/picture.jpg"}
                      alt={event.eventName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Dark Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* Top Badge & Heart */}
                    <div className="absolute top-4 left-0 right-4 flex justify-between items-start">
                      <span className="bg-white text-yellow-600 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        Trending
                      </span>
                      <button className="text-white hover:text-red-400 transition-colors p-1">
                        <IoHeartOutline size={28} />
                      </button>
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute bottom-24 left-5 right-5 text-white pb-4">
                      <h3 className="text-2xl font-bold mb-1 leading-tight">
                        {event.eventName}
                      </h3>
                      <p className="text-gray-300 text-sm font-medium">
                        {event.date || "September 14"}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 w-full bg-[#3b1c6e] p-4 flex justify-between items-center">
                    <div className="text-white space-y-1">
                      <div className="flex items-center gap-1.5 text-[14px] opacity-80">
                        <HiOutlineLocationMarker className="text-purple-300" />
                        <span>{event.location || "Riyadh Arena"}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[14px] opacity-80">
                        <HiOutlineClock className="text-purple-300" />
                        <span>07:00pm - 11:00pm</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[14px] opacity-80">
                        <MdConfirmationNumber className="text-purple-300" />
                        <span>
                          From{" "}
                          <span className="font-bold text-white text-xs">
                            ${event.price || "49"}
                          </span>
                        </span>
                      </div>
                    </div>

                    <button
                      className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-5 py-2 rounded-xl text-[16px] font-bold shadow-lg hover:brightness-110 transition-all cursor-pointer"
                      onClick={() => navigate(`/event-details/${event._id}`)}
                    >
                      Book Now
                    </button>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}

export default PopularEvents;

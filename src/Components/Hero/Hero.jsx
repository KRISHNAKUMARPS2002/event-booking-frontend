// src/components/Hero/Hero.jsx
import React, { useState, useRef, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { IoIosArrowDown } from "react-icons/io";
import { MdClose } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const HeroImage = ({ src, alt }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Skeleton Shimmer Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-0 bg-gray-800 flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-shimmer bg-[length:200%_100%]"></div>
        </div>
      )}

      {/* Actual Image */}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Dark Overlay (Sits on top of the image) */}
      <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
    </div>
  );
};

function Hero() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [popularEvents, setPopularEvents] = useState([]);
  const [mobileSheet, setMobileSheet] = useState(null);

  const locationRef = useRef(null);
  const calendarRef = useRef(null);
  const eventRef = useRef(null);
  const navigate = useNavigate();

  const eventTypes = [
    "Concert",
    "Conference",
    "Sports",
    "Festival",
    "Theater",
    "Wedding",
  ];

  /* ---------------- CLOSE DROPDOWNS ---------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      // Check location dropdown
      if (locationRef.current && !locationRef.current.contains(e.target)) {
        if (openDropdown === 1) {
          setOpenDropdown(null);
        }
      }

      // Check calendar
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        if (showCalendar) {
          setShowCalendar(false);
        }
      }

      if (eventRef.current && !eventRef.current.contains(e.target)) {
        if (openDropdown === 3) {
          setOpenDropdown(null);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown, showCalendar]);

  /* ---------------- FETCH POPULAR EVENTS ---------------- */
  useEffect(() => {
    const fetchPopularEvents = async () => {
      try {
        let url = `${API_BASE_URL}/api/events/popular?`;
        if (selectedLocation) url += `location=${selectedLocation}&`;
        if (selectedDate)
          url += `date=${selectedDate.toISOString().split("T")[0]}`;

        const res = await fetch(url);
        const data = await res.json();

        if (data.success) setPopularEvents(data.data);
      } catch (err) {
        console.error("Error fetching popular events", err);
      }
    };
    fetchPopularEvents();
  }, [selectedLocation, selectedDate]);

  return (
    <section className="relative w-full h-[85vh] sm:h-[90vh] min-h-[500px] bg-black">
      {/* Custom Pagination Styles */}
      <style>{`
        .swiper-pagination {
          bottom: 30px !important;
          display: flex;
          justify-content: center;
          z-index: 20;
        }

        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5) !important;
          width: 10px !important;
          height: 10px !important;
          margin: 0 6px !important;
          border-radius: 50% !important;
          transition: all 0.3s ease !important;
          cursor: pointer !important;
        }

        .swiper-pagination-bullet-active {
          background: rgba(255, 255, 255, 1) !important;
          width: 28px !important;
          border-radius: 5px !important;
          box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3) !important;
        }

        .swiper-pagination-bullet:hover {
          background: rgba(255, 255, 255, 0.8) !important;
        }

        /* Custom Calendar Styling */
        .react-calendar {
          background: transparent !important;
          border: none !important;
        }

        .react-calendar__month-view__weekdays {
          color: rgba(255, 255, 255, 0.7) !important;
        }

        .react-calendar__tile {
          color: rgba(255, 255, 255, 0.9) !important;
          border-radius: 8px !important;
        }

        .react-calendar__tile--now {
          background: rgba(255, 255, 255, 0.2) !important;
        }

        .react-calendar__tile--active {
          background: linear-gradient(135deg, #4aa5f4, #c863f6) !important;
          border-radius: 8px !important;
        }

        .react-calendar__navigation {
          margin-bottom: 1rem !important;
        }

        .react-calendar__navigation button {
          color: rgba(255, 255, 255, 0.8) !important;
          font-weight: 500 !important;
        }

        .react-calendar__navigation button:hover {
          color: rgba(255, 255, 255, 1) !important;
        }

        /* Shimmer Animation */
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .animate-shimmer {
          animation: shimmer 2s infinite linear;
        }
      `}</style>

      {/* ---------------- FILTER BAR  ---------------- */}
      <div className="absolute top-4 sm:top-6 lg:top-8 left-1/2 -translate-x-1/2 z-30 w-[98%] sm:w-[95%] max-w-7xl px-4 sm:px-0">
        {/* Container */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0 bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl sm:rounded-2xl p-2 sm:p-2 shadow-2xl sm:divide-x sm:divide-white/20 overflow-visible">
          {/* 1. LOCATION SELECTOR */}
          <div className="flex-1 relative" ref={locationRef}>
            <button
              className="w-full flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 text-white text-xs sm:text-sm lg:text-[15px] font-medium hover:bg-white/10 transition-colors rounded-lg sm:rounded-none sm:rounded-l-xl"
              onClick={() => {
                if (window.innerWidth <= 640) {
                  setMobileSheet("location");
                } else {
                  setOpenDropdown(openDropdown === 1 ? null : 1);
                }
              }}
            >
              <span className="truncate font-semibold">
                {selectedLocation || "Abu Dhabi"}
              </span>
              <IoIosArrowDown
                className={`opacity-70 flex-shrink-0 ml-1 transition-transform duration-300 ${openDropdown === 1 ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {openDropdown === 1 && (
              <div className="absolute top-full left-0 right-0 -mx-2 sm:-mx-0.5 mt-3 w-[calc(100%+1rem)] sm:w-[calc(100%+0.25rem)] bg-black backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden py-2 animate-fadeIn z-50">
                {[
                  "Abu Dhabi",
                  "Dubai",
                  "United Kingdom",
                  "Oman",
                  "Paris",
                  "London",
                  "New York",
                ].map((loc) => (
                  <div
                    key={loc}
                    className="px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-white/90 hover:bg-white/20 hover:text-white cursor-pointer transition-all font-medium"
                    onClick={() => {
                      setSelectedLocation(loc);
                      setOpenDropdown(null);
                    }}
                  >
                    {loc}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. DATE SELECTOR */}
          <div className="flex-1 relative" ref={calendarRef}>
            <button
              className="w-full flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 text-white text-xs sm:text-sm lg:text-[15px] font-medium hover:bg-white/10 transition-colors rounded-lg sm:rounded-none"
              onClick={() => {
                if (window.innerWidth <= 640) {
                  setMobileSheet("date");
                } else {
                  setShowCalendar(!showCalendar);
                }
              }}
            >
              <span className="truncate font-semibold">
                {selectedDate ? selectedDate.toDateString() : "Select Date"}
              </span>
              <IoIosArrowDown
                className={`opacity-70 flex-shrink-0 ml-1 transition-transform duration-300 ${showCalendar ? "rotate-180" : ""}`}
              />
            </button>

            {/* Calendar Popup */}
            {showCalendar && (
              <div className="absolute top-full left-0 right-0 -mx-2 sm:-mx-0.5 mt-3 w-[calc(100%+1rem)] sm:w-[calc(100%+0.25rem)] z-50 bg-black backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl flex justify-center">
                <div className="p-4">
                  <Calendar
                    onChange={(date) => {
                      setSelectedDate(date);
                      setShowCalendar(false);
                    }}
                    value={selectedDate}
                    className="!bg-transparent !border-none !text-white !w-64"
                    tileClassName="text-white hover:bg-white/10 rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. EVENT TYPE */}
          <div className="flex-1 relative" ref={eventRef}>
            <button
              className="w-full flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 text-white text-xs sm:text-sm lg:text-[15px] font-medium hover:bg-white/10 transition-colors rounded-lg sm:rounded-none"
              onClick={() => {
                if (window.innerWidth <= 640) {
                  setMobileSheet("event");
                } else {
                  setOpenDropdown(openDropdown === 3 ? null : 3);
                }
              }}
            >
              <span className="truncate font-semibold">
                {selectedEvent || "Select Event"}
              </span>
              <IoIosArrowDown
                className={`opacity-70 flex-shrink-0 ml-1 transition-transform duration-300 ${openDropdown === 3 ? "rotate-180" : ""}`}
              />
            </button>

            {/* Event Dropdown */}
            {openDropdown === 3 && (
              <div className="absolute top-full left-0 right-0 -mx-2 sm:-mx-0.5 mt-3 w-[calc(100%+1rem)] sm:w-[calc(100%+0.25rem)] bg-black backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden py-2 animate-fadeIn z-50">
                {eventTypes.map((event) => (
                  <div
                    key={event}
                    className="px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-white/90 hover:bg-white/20 hover:text-white cursor-pointer transition-all font-medium"
                    onClick={() => {
                      setSelectedEvent(event);
                      setOpenDropdown(null);
                    }}
                  >
                    {event}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4. SEARCH BUTTON */}
          <div className="p-1 w-full sm:w-auto">
            <button
              className="w-full sm:w-auto bg-linear-to-r from-[#6f8cff] to-[#c56bfa] text-white px-6 sm:px-8 py-2.5 sm:py-2.5 rounded-xl text-xs sm:text-sm lg:text-[15px] font-semibold shadow-lg hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
              onClick={() => navigate("/allevents")}
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* ---------------- SWIPER HERO SLIDER ---------------- */}
      <Swiper
        modules={[Pagination, Autoplay]}
        autoplay={{ delay: 4000 }}
        loop={popularEvents.length > 1}
        pagination={{ clickable: true, dynamicBullets: true }}
        className="w-full h-full"
      >
        {popularEvents.length === 0 && (
          <SwiperSlide>
            <div className="relative w-full h-full flex items-center justify-center bg-gray-900">
              <h1 className="text-white text-xl sm:text-2xl">
                No events found
              </h1>
            </div>
          </SwiperSlide>
        )}

        {popularEvents.map((event) => (
          <SwiperSlide key={event._id}>
            <div className="relative w-full h-full px-3">
              {/* Background Image with Dark Overlay - Using HeroImage Component */}
              <div className="absolute inset-0">
                <HeroImage src={event.mediaFiles?.[0]} alt={event.eventName} />
              </div>

              {/* Hero Content */}
              <div className="relative z-10 h-full flex flex-col justify-center items-start px-4 max-w-7xl mx-auto pt-16 sm:pt-20">
                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight max-w-4xl drop-shadow-lg">
                  {event.eventName}
                </h1>

                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mb-6 sm:mb-10 max-w-2xl leading-relaxed drop-shadow-md line-clamp-3">
                  {event.description
                    ? event.description.slice(0, 150) + "..."
                    : "Lorem ipsum nibh eget et diam lectus sed dictum pellentesque non enim."}
                </p>

                <button
                  className="bg-linear-to-r from-[#4aa5f4] to-[#c863f6] text-white px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-lg text-sm sm:text-lg font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer"
                  onClick={() => navigate(`/event-details/${event._id}`)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ---------------- MOBILE BOTTOM SHEET ---------------- */}
      {mobileSheet && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 backdrop-blur-md"
          onClick={() => setMobileSheet(null)}
        >
          <div
            className="w-full max-w-md bg-[#1a1a1a]/80 backdrop-blur-xl rounded-t-3xl p-6 shadow-2xl animate-slideInUp border-t border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle Bar with Close Button */}
            <div className="flex justify-between items-center mb-6">
              <div className="w-12 h-1.5 bg-white/30 rounded-full"></div>
              <button
                onClick={() => setMobileSheet(null)}
                className="text-white hover:bg-white/10 p-2 rounded-lg transition-colors"
              >
                <MdClose size={24} />
              </button>
            </div>

            {mobileSheet === "location" && (
              <>
                <h3 className="text-white text-lg font-bold mb-4 text-center">
                  Select Location
                </h3>
                <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto">
                  {[
                    "Abu Dhabi",
                    "Dubai",
                    "United Kingdom",
                    "Oman",
                    "Paris",
                    "London",
                    "New York",
                  ].map((loc) => (
                    <button
                      key={loc}
                      className="w-full text-left px-4 py-3.5 text-gray-200 hover:bg-white/15 rounded-xl transition-colors font-medium border-b border-white/10 last:border-0"
                      onClick={() => {
                        setSelectedLocation(loc);
                        setMobileSheet(null);
                      }}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </>
            )}

            {mobileSheet === "date" && (
              <div className="flex flex-col items-center">
                <h3 className="text-white text-lg font-bold mb-4">
                  Select Date
                </h3>
                <Calendar
                  onChange={(date) => {
                    setSelectedDate(date);
                    setMobileSheet(null);
                  }}
                  value={selectedDate}
                  className="!bg-transparent !border-none !text-white"
                  tileClassName="text-white hover:bg-white/10 rounded-lg p-2"
                />
              </div>
            )}

            {mobileSheet === "event" && (
              <>
                <h3 className="text-white text-lg font-bold mb-4 text-center">
                  Select Event Type
                </h3>
                <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto">
                  {eventTypes.map((evt) => (
                    <button
                      key={evt}
                      className="w-full text-left px-4 py-3.5 text-gray-200 hover:bg-white/15 rounded-xl transition-colors font-medium border-b border-white/10 last:border-0"
                      onClick={() => {
                        setSelectedEvent(evt);
                        setMobileSheet(null);
                      }}
                    >
                      {evt}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Hero;

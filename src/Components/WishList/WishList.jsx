// src/Components/WishList/WishList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { HiOutlineLocationMarker, HiOutlineClock } from "react-icons/hi";
import { IoHeart } from "react-icons/io5";
import { MdConfirmationNumber } from "react-icons/md";
import { useAuth } from "../../context/AuthContext";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const WishList = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { user } = useAuth();
  const userEmail = user?.email;

  useEffect(() => {
    const fetchWishlist = async () => {
      setLoading(true);
      try {
        if (userEmail) {
          const res = await axios.get(
            `${API_BASE_URL}/api/wishlist/${userEmail}`,
          );
          if (res.data.success) {
            setWishlist(res.data.data);
          }
        }
      } catch (err) {
        console.error("Error fetching wishlist", err);
      } finally {
        setLoading(false);
      }
    };

    if (userEmail) {
      fetchWishlist();
    } else {
      setLoading(false);
    }
  }, [userEmail]);

  const handleRemove = async (eventId) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/api/wishlist/toggle`, {
        userEmail: userEmail,
        eventId: eventId,
      });

      if (res.data.success) {
        setWishlist((prev) =>
          prev.filter((item) => item.eventId?._id !== eventId),
        );
      }
    } catch (err) {
      console.error("Failed to remove from wishlist", err);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-xl text-gray-600 mb-4">
          Please log in to view your wishlist.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="bg-purple-600 text-white px-6 py-2 rounded-xl font-bold"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          My Wishlist
        </h2>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.length === 0 ? (
              <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
                <p className="text-xl text-gray-400 font-medium">
                  Your wishlist is empty.
                </p>
                <button
                  onClick={() => navigate("/")}
                  className="mt-4 text-purple-600 font-semibold hover:underline"
                >
                  Browse Events
                </button>
              </div>
            ) : (
              wishlist.map((item) => {
                const event = item.eventId || {};

                if (!event._id) return null;

                const imageUrl =
                  event.mediaFiles && event.mediaFiles.length > 0
                    ? event.mediaFiles[0].startsWith("http")
                      ? event.mediaFiles[0]
                      : `${API_BASE_URL}/uploads/${event.mediaFiles[0]}`
                    : "/assets/picture.jpg";

                const minPrice =
                  event.seatingCategories?.length > 0
                    ? Math.min(
                        ...event.seatingCategories.map((cat) => cat.price),
                      )
                    : 0;

                return (
                  <article
                    key={item._id}
                    className="relative group rounded-3xl overflow-hidden shadow-xl bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                    onClick={() => navigate(`/event-details/${event._id}`)}
                  >
                    {/* --- Image Section --- */}
                    <div className="relative h-[450px] w-full overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={event.eventName}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Dark Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2a1b3d] via-black/20 to-transparent opacity-90" />

                      {/* --- Top Section: Badge & Heart --- */}
                      <div className="absolute top-4 left-0 right-4 z-20 flex justify-between items-start">
                        {/* Badge */}
                        <span className="bg-white text-purple-600 px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-md rounded-r-lg">
                          Wishlisted
                        </span>

                        {/* Heart Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemove(event._id);
                          }}
                          className="bg-white/20 backdrop-blur-md p-3 rounded-full text-red-500 hover:bg-white transition-all duration-300 shadow-lg group-hover:scale-110"
                          title="Remove from Wishlist"
                        >
                          <IoHeart size={24} />
                        </button>
                      </div>

                      {/* --- Content Overlay (Title & Date) --- */}
                      <div className="absolute bottom-32 left-6 right-6 text-white pb-2 z-10">
                        <h3 className="text-2xl font-bold mb-2 leading-tight drop-shadow-lg line-clamp-2">
                          {event.eventName}
                        </h3>
                        <p className="text-gray-200 text-sm font-medium tracking-wide drop-shadow-md">
                          {event.date || "Date TBA"}
                        </p>
                      </div>
                    </div>

                    {/* --- Bottom Info Bar --- */}
                    <div className="absolute bottom-0 w-full bg-[#3b1c6e] p-5 flex justify-between items-center z-20">
                      <div className="text-white space-y-1.5">
                        {/* Location */}
                        <div className="flex items-center gap-2 text-[13px] opacity-90">
                          <HiOutlineLocationMarker
                            className="text-purple-300 shrink-0"
                            size={16}
                          />
                          <span className="truncate max-w-[130px]">
                            {event.location || "Location TBA"}
                          </span>
                        </div>

                        {/* Time */}
                        <div className="flex items-center gap-2 text-[13px] opacity-90">
                          <HiOutlineClock
                            className="text-purple-300 shrink-0"
                            size={16}
                          />
                          <span>{event.time || "Time TBA"}</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-2 text-[13px] opacity-90">
                          <MdConfirmationNumber
                            className="text-purple-300 shrink-0"
                            size={16}
                          />
                          <span>
                            From{" "}
                            <span className="font-bold text-white text-sm">
                              ₹{minPrice > 0 ? minPrice : "TBA"}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Book Now Button */}
                      <button
                        className="bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:shadow-purple-500/30 hover:brightness-110 transition-all whitespace-nowrap transform active:scale-95"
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
              })
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default WishList;

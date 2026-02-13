// src/Components/AddHotels/AddHotels.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import Pagination from "../Shared/Pagination";
import {
  FiEdit,
  FiTrash2,
  FiBarChart2,
  FiMapPin,
  FiTrendingUp,
  FiStar,
} from "react-icons/fi";
import { SlCalender, SlNotebook, SlUserFollow } from "react-icons/sl";
import { LuClock3 } from "react-icons/lu";
import { FaDollarSign } from "react-icons/fa";

const AddHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const navigate = useNavigate();

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get("/api/hotels/all-hotels");
      if (res.data.success) {
        setHotels(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch hotels:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // --- PAGINATION LOGIC ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentHotels = hotels.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(hotels.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Helper for Skeleton Loading
  const SkeletonCard = () => (
    <div className="w-full h-[300px] bg-white rounded-[22px] shadow-sm border border-gray-100 p-4 animate-pulse flex flex-col sm:flex-row gap-4">
      <div className="w-full sm:w-[40%] bg-gray-200 rounded-xl h-48 sm:h-full"></div>
      <div className="flex-1 space-y-4 py-2">
        <div className="h-6 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="flex gap-2 pt-4">
          <div className="h-8 w-20 bg-gray-200 rounded-full"></div>
          <div className="h-8 w-20 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-[#f6f7fb]">
      {/* TOPBAR */}
      <div className="fixed top-0 left-0 w-full z-20">
        <Topbar />
      </div>

      {/* SIDEBAR */}
      <div className="hidden lg:block fixed top-[90px] left-0 w-[240px] h-[calc(100vh-90px)] z-15">
        <AdminSidebar />
      </div>

      {/* MAIN CONTENT */}
      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12 transition-all duration-300">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-7">
          <div className="w-[42px] h-[42px] rounded-xl bg-gradient-to-br from-[#7a5cff] to-[#ff77c9] flex items-center justify-center shadow-md">
            <SlCalender className="text-[22px] text-white" />
          </div>
          <h2 className="text-[28px] font-bold text-[#222]">Hotels</h2>
          <span className="text-sm font-medium text-[#555] sm:ml-auto">
            Aug 01 - Aug 07
          </span>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
          {/* Card 1: Listed Hotels */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#5ecbff] to-[#c289ff] flex items-center justify-center shadow-sm">
              <SlNotebook className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Listed Hotels</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">
                {hotels.length} Hotels
              </h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#16a382] font-medium">
              <FiTrendingUp className="text-lg" /> 18.5% compared to last month
            </p>
          </div>

          {/* Card 2: Revenue */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#72d9ff] to-[#b991ff] flex items-center justify-center shadow-sm">
              <FaDollarSign className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Revenue</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">
                $40,500.00
              </h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#16a382] font-medium">
              <FiTrendingUp className="text-lg" /> 18.5% compared to last month
            </p>
          </div>

          {/* Card 3: Bookings */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#6dffa1] to-[#c08dff] flex items-center justify-center shadow-sm">
              <SlUserFollow className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Bookings</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">23,485</h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#16a382] font-medium">
              <FiTrendingUp className="text-lg" /> 18.5% compared to last month
            </p>
          </div>
        </div>

        {/* HOTEL LIST SECTION */}
        <h3 className="text-xl font-semibold mb-5 text-[#222]">
          Recently Updated Events
        </h3>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* ADD NEW HOTEL CARD */}
          <div
            onClick={() => navigate("/admin/hotels/add")}
            className="w-full h-auto min-h-[280px] bg-white rounded-[25px] border border-[#eaeaea] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-center items-center text-center p-6"
          >
            <p className="text-[55px] font-light text-[#2b8cff] m-0 leading-none">
              +
            </p>
            <p className="mt-3 text-[24px] font-semibold text-[#2b8cff]">
              List new hotel
            </p>
            <p className="mt-2 w-[80%] text-sm text-[#0aab87] leading-relaxed">
              Add a new hotel and enter all the details to get started
            </p>
          </div>

          {/* LOADING SKELETONS OR DATA */}
          {isLoading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            currentHotels.map((hotel) => (
              <div
                key={hotel._id}
                className="w-full flex flex-col sm:flex-row bg-white rounded-[22px] overflow-hidden shadow-[0_5px_16px_rgba(0,0,0,0.08)] hover:shadow-xl transition-all duration-300 min-h-[280px]"
              >
                {/* LEFT SIDE (Image) */}
                <div className="w-full sm:w-[45%] h-[200px] sm:h-auto relative shrink-0">
                  <img
                    src={hotel.mediaFiles?.[0] || "/assets/picture.jpg"}
                    className="w-full h-full object-cover"
                    alt={hotel.hotelName}
                  />
                  {/* Optional: Overlay gradient or tag if needed */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>

                {/* RIGHT SIDE (Content) */}
                <div className="w-full sm:w-[55%] p-5 flex flex-col justify-center relative">
                  {/* Title & Stars */}
                  <div className="mb-3">
                    <h3 className="text-[20px] font-bold text-[#111] leading-tight mb-1">
                      {hotel.hotelName}
                    </h3>
                    <div className="flex text-[#7a5cff] text-sm gap-1">
                      {[1, 2, 3, 4, 5].map((_, i) => (
                        <FiStar key={i} className="fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Details List */}
                  <div className="flex flex-col gap-2.5 mb-5">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#00a37a]">
                      <FiMapPin className="text-[#999] text-base shrink-0" />
                      <span className="truncate text-gray-600">
                        {hotel.location}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-medium text-[#00a37a]">
                      <FaDollarSign className="text-[#999] text-base shrink-0" />
                      <span className="text-gray-600">
                        From{" "}
                        <span className="text-[#00a37a] font-bold">
                          ₹{hotel.roomCategories?.[0]?.price || 0}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-medium text-[#00a37a]">
                      <SlUserFollow className="text-[#999] text-base shrink-0" />
                      <span className="text-gray-600">
                        {hotel.roomCategories?.reduce(
                          (acc, r) => acc + r.roomsAvailable,
                          0,
                        ) || 0}{" "}
                        Rooms
                      </span>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex items-center gap-5 pt-3 border-t border-gray-100">
                    <button className="flex items-center gap-1.5 text-[#5d4bff] font-semibold text-[13px] hover:underline">
                      <FiEdit /> Edit
                    </button>
                    <button className="flex items-center gap-1.5 text-[#ff4b4b] font-semibold text-[13px] hover:underline">
                      <FiTrash2 /> Delete
                    </button>
                    <button className="flex items-center gap-1.5 text-[#00c67a] font-semibold text-[13px] hover:underline">
                      <FiBarChart2 /> Track
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PAGINATION COMPONENT */}
        {!isLoading && hotels.length > 0 && (
          <div className="mt-8 pb-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AddHotels;

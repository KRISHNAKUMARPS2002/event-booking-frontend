// src/Components/AddHotels/AddHotels.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import Pagination from "../Shared/Pagination";
import HotelSkeleton from "./HotelSkeleton";
import ConfirmationModal from "../Shared/ConfirmationModal";
import HotelDetailsModal from "./HotelDetailsModal";
import {
  FiEdit,
  FiTrash2,
  FiBarChart2,
  FiMapPin,
  FiTrendingUp,
  FiStar,
  FiImage,
} from "react-icons/fi";
import { SlCalender, SlNotebook, SlUserFollow } from "react-icons/sl";
import { FaDollarSign } from "react-icons/fa";

const AddHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    hotelId: null,
  });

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

  // --- DELETE HANDLER ---
  const handleDeleteClick = (id, e) => {
    e.stopPropagation();
    setConfirmModal({ isOpen: true, hotelId: id });
  };

  const handleConfirmDelete = async () => {
    try {
      const res = await axios.delete(
        `/api/hotels/delete/${confirmModal.hotelId}`,
      );
      if (res.data.success) {
        setHotels(hotels.filter((hotel) => hotel._id !== confirmModal.hotelId));
        setConfirmModal({ isOpen: false, hotelId: null });
      }
    } catch (error) {
      console.error("Failed to delete hotel", error);
      alert("Failed to delete hotel. Please try again.");
    }
  };

  // --- EDIT HANDLER ---
  const handleEdit = (id, e) => {
    e.stopPropagation();
    navigate(`/admin/hotels/edit/${id}`);
  };

  return (
    <div className="min-h-screen w-full bg-[#f6f7fb]">
      {/* CONFIRMATION MODAL */}
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false, hotelId: null })}
        onConfirm={handleConfirmDelete}
        title="Delete Hotel"
        message="Are you sure you want to delete this hotel? This action cannot be undone."
      />

      {/* HOTEL DETAILS MODAL */}
      {selectedHotel && (
        <HotelDetailsModal
          hotel={selectedHotel}
          onClose={() => setSelectedHotel(null)}
          onEdit={(id, e) => {
            e.stopPropagation();
            setSelectedHotel(null);
            navigate(`/admin/hotels/edit/${id}`);
          }}
          onDelete={(id, e) => {
            e.stopPropagation();
            setSelectedHotel(null);
            handleDeleteClick(id, e);
          }}
        />
      )}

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
            Management Panel
          </span>
        </div>

        {/* STATS CARDS (Unchanged) */}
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
              <FiTrendingUp className="text-lg" /> Live from database
            </p>
          </div>

          {/* Card 2: Total Rooms */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#72d9ff] to-[#b991ff] flex items-center justify-center shadow-sm">
              <FaDollarSign className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Total Rooms</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">
                {hotels.reduce(
                  (total, h) =>
                    total +
                    (h.roomCategories?.reduce(
                      (sum, r) => sum + r.roomsAvailable,
                      0,
                    ) || 0),
                  0,
                )}
              </h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#16a382] font-medium">
              <FiTrendingUp className="text-lg" /> Available capacity
            </p>
          </div>

          {/* Card 3: Room Categories */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#6dffa1] to-[#c08dff] flex items-center justify-center shadow-sm">
              <SlUserFollow className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Room Categories</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">
                {hotels.reduce(
                  (total, h) => total + (h.roomCategories?.length || 0),
                  0,
                )}
              </h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#16a382] font-medium">
              <FiTrendingUp className="text-lg" /> Types configured
            </p>
          </div>
        </div>

        {/* HOTEL LIST SECTION */}
        <h3 className="text-xl font-semibold mb-5 text-[#222]">All Hotels</h3>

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
              Add new hotel
            </p>
            <p className="mt-2 w-[80%] text-sm text-[#0aab87] leading-relaxed">
              Add a new hotel and enter all the details to get started
            </p>
          </div>

          {/* LOADING SKELETONS OR DATA */}
          {isLoading ? (
            <>
              <HotelSkeleton />
              <HotelSkeleton />
              <HotelSkeleton />
            </>
          ) : currentHotels.length === 0 ? (
            <div className="col-span-1 xl:col-span-2 text-center py-12">
              <p className="text-gray-500 text-lg">No hotels found</p>
            </div>
          ) : (
            currentHotels.map((hotel) => (
              <div
                key={hotel._id}
                onClick={() => setSelectedHotel(hotel)}
                className="w-full flex flex-col sm:flex-row bg-white rounded-[22px] overflow-hidden shadow-[0_5px_16px_rgba(0,0,0,0.08)] hover:shadow-xl transition-all duration-300 min-h-[280px] cursor-pointer group"
              >
                {/* LEFT SIDE (Image) */}
                <div className="w-full sm:w-[45%] h-[200px] sm:h-auto relative shrink-0 overflow-hidden">
                  <img
                    src={hotel.mediaFiles?.[0] || "/assets/picture.jpg"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    alt={hotel.hotelName}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                  {/* Star Rating Badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-md">
                    <div className="flex text-[#fbbf24] text-xs gap-0.5">
                      {[1, 2, 3, 4, 5].map((_, i) => (
                        <FiStar key={i} className="fill-current" size={12} />
                      ))}
                    </div>
                  </div>

                  {/* ✅ NEW: Multiple Images Indicator */}
                  {hotel.mediaFiles?.length > 1 && (
                    <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-[2px] text-white text-[10px] font-semibold px-2 py-1 rounded-md flex items-center gap-1.5 shadow-sm border border-white/10">
                      <FiImage className="text-xs" />
                      <span>{hotel.mediaFiles.length} Photos</span>
                    </div>
                  )}
                </div>

                {/* RIGHT SIDE (Content) */}
                <div className="w-full sm:w-[55%] p-5 flex flex-col justify-center relative">
                  {/* Title */}
                  <div className="mb-3">
                    <h3 className="text-[20px] font-bold text-[#111] leading-tight mb-1">
                      {hotel.hotelName}
                    </h3>
                    <p className="text-[12px] text-[#888] font-medium">
                      {hotel.roomCategories?.length || 0} room type
                      {hotel.roomCategories?.length !== 1 ? "s" : ""}
                    </p>
                  </div>

                  {/* Details List */}
                  <div className="flex flex-col gap-2.5 mb-5">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#666]">
                      <FiMapPin className="text-[#999] text-base shrink-0" />
                      <span className="truncate">{hotel.location}</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-medium text-[#666]">
                      <FaDollarSign className="text-[#999] text-base shrink-0" />
                      <span>
                        From{" "}
                        <span className="text-[#00a37a] font-bold">
                          ₹{hotel.roomCategories?.[0]?.price || 0}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-medium text-[#666]">
                      <SlUserFollow className="text-[#999] text-base shrink-0" />
                      <span>
                        {hotel.roomCategories?.reduce(
                          (acc, r) => acc + r.roomsAvailable,
                          0,
                        ) || 0}{" "}
                        Rooms Available
                      </span>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex items-center gap-5 pt-3 border-t border-gray-100">
                    <button
                      onClick={(e) => handleEdit(hotel._id, e)}
                      className="flex items-center gap-1.5 text-[#5d4bff] font-semibold text-[13px] hover:underline transition-colors"
                    >
                      <FiEdit /> Edit
                    </button>
                    <button
                      onClick={(e) => handleDeleteClick(hotel._id, e)}
                      className="flex items-center gap-1.5 text-[#ff4b4b] font-semibold text-[13px] hover:underline transition-colors"
                    >
                      <FiTrash2 /> Delete
                    </button>
                    <button className="flex items-center gap-1.5 text-[#00c67a] font-semibold text-[13px] hover:underline transition-colors">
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

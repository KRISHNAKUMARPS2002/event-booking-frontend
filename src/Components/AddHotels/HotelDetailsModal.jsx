// src/Components/AddHotels/HotelDetailsModal.jsx

import React from "react";
import {
  FiX,
  FiMapPin,
  FiDollarSign,
  FiEdit,
  FiTrash2,
  FiDownload,
  FiInfo,
  FiStar,
} from "react-icons/fi";
import { SlUserFollow } from "react-icons/sl";

const HotelDetailsModal = ({ hotel, onClose, onEdit, onDelete }) => {
  if (!hotel) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl animate-fade-in-up overflow-hidden flex flex-col">
        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1 scrollbar-hide">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white text-gray-600 transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <FiX size={20} />
          </button>

          {/* Banner Image */}
          <div className="relative h-48 sm:h-64 w-full shrink-0">
            <img
              src={hotel.mediaFiles?.[0] || "/assets/picture.jpg"}
              alt={hotel.hotelName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            {/* Header Overlay */}
            <div className="absolute bottom-6 left-6 text-white">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="bg-[#ff5c97] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Hotel
                </span>
                <div className="flex text-[#fbbf24] text-sm gap-0.5">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <FiStar key={i} className="fill-current" size={14} />
                  ))}
                </div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                {hotel.hotelName}
              </h2>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Key Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg shrink-0">
                  <FiMapPin size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Location
                  </p>
                  <p className="text-gray-800 font-medium text-sm">
                    {hotel.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-pink-100 text-pink-600 rounded-lg shrink-0">
                  <FiDollarSign size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Starting Price
                  </p>
                  <p className="text-gray-800 font-bold text-sm">
                    ₹{hotel.roomCategories?.[0]?.price || 0}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg shrink-0">
                  <SlUserFollow size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Total Rooms
                  </p>
                  <p className="text-gray-800 font-medium text-sm">
                    {hotel.roomCategories?.reduce(
                      (acc, r) => acc + r.roomsAvailable,
                      0,
                    ) || 0}{" "}
                    Available
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0">
                  <FiInfo size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Room Types
                  </p>
                  <p className="text-gray-800 font-medium text-sm">
                    {hotel.roomCategories?.length || 0} categor
                    {hotel.roomCategories?.length === 1 ? "y" : "ies"}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <FiInfo className="text-indigo-500" /> About Hotel
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {hotel.description || "No description provided for this hotel."}
              </p>
            </div>

            {/* Room Categories Table */}
            {hotel.roomCategories && hotel.roomCategories.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  Room Categories & Pricing
                </h3>
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                          Room Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                          Available
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {hotel.roomCategories.map((room, idx) => (
                        <tr
                          key={idx}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {room.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-indigo-600">
                            ₹{room.price}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {room.roomsAvailable} Room
                            {room.roomsAvailable === 1 ? "" : "s"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Gallery */}
            {hotel.mediaFiles && hotel.mediaFiles.length > 1 && (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  Gallery
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {hotel.mediaFiles.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative h-24 rounded-lg overflow-hidden border border-gray-200 hover:border-indigo-400 transition-colors"
                    >
                      <img
                        src={img}
                        alt={`${hotel.hotelName} ${idx + 1}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 flex justify-between gap-3 border-t border-gray-200 shrink-0 flex-wrap">
          <div className="flex gap-2">
            <button
              onClick={(e) => onEdit(hotel._id, e)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg cursor-pointer"
            >
              <FiEdit size={16} /> Edit
            </button>
            <button
              onClick={(e) => onDelete(hotel._id, e)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition-colors shadow-md hover:shadow-lg cursor-pointer"
            >
              <FiTrash2 size={16} /> Delete
            </button>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelDetailsModal;

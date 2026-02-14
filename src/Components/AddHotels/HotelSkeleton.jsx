// src/Components/AddHotels/HotelSkeleton.jsx

import React from "react";

const HotelSkeleton = () => {
  return (
    <div className="w-full flex flex-col sm:flex-row bg-white rounded-[22px] overflow-hidden shadow-lg border border-gray-100 animate-pulse min-h-[280px]">
      {/* LEFT SIDE (Image Placeholder) */}
      <div className="w-full sm:w-[45%] h-[200px] sm:h-auto bg-gray-200 relative shrink-0">
        {/* Star Badge Placeholder */}
        <div className="absolute top-3 right-3 w-20 h-6 bg-gray-300 rounded-lg"></div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full sm:w-[55%] p-5 flex flex-col justify-center">
        {/* Title */}
        <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-2"></div>

        {/* Subtitle */}
        <div className="h-4 bg-gray-200 rounded-md w-1/3 mb-5"></div>

        {/* Info Icons List */}
        <div className="flex flex-col gap-2.5 mb-5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded-full shrink-0"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded-full shrink-0"></div>
            <div className="h-3 bg-gray-200 rounded w-1/3"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded-full shrink-0"></div>
            <div className="h-3 bg-gray-200 rounded w-2/5"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-5 pt-3 border-t border-gray-100">
          <div className="h-4 w-12 bg-gray-200 rounded"></div>
          <div className="h-4 w-12 bg-gray-200 rounded"></div>
          <div className="h-4 w-12 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default HotelSkeleton;

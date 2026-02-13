// src/Components/AdminEvents/AdminEventSkeleton.jsx
import React from "react";

const AdminEventSkeleton = () => {
  return (
    <div className="w-full flex flex-col sm:flex-row bg-white rounded-[22px] overflow-hidden shadow-lg border border-gray-100 animate-pulse min-h-[320px]">
      {/* LEFT SIDE (Image Placeholder) */}
      <div className="w-full sm:w-[40%] h-[200px] sm:h-auto bg-gray-200 relative shrink-0">
        {/* Badge Placeholder */}
        <div className="absolute top-3 left-3 w-12 h-6 bg-gray-300 rounded-lg"></div>

        {/* Book Button Placeholder ) */}
        <div className="hidden sm:flex absolute bottom-0 left-0 w-full p-4 items-center justify-between">
          <div className="w-full h-10 rounded-[18px] bg-gray-300 opacity-60"></div>
        </div>
      </div>

      {/* RIGHT SIDE  */}
      <div className="w-full sm:w-[60%] p-6 flex flex-col justify-center">
        {/* Title */}
        <div className="h-7 bg-gray-200 rounded-md w-3/4 mb-3"></div>

        {/* Date */}
        <div className="h-4 bg-gray-200 rounded-md w-1/3 mb-5"></div>

        {/* Info Icons List */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
            <div className="h-3 bg-gray-200 rounded w-1/3"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
            <div className="h-3 bg-gray-200 rounded w-2/5"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6 mt-auto pt-4 border-t border-gray-100">
          <div className="h-5 w-16 bg-gray-200 rounded"></div>
          <div className="h-5 w-16 bg-gray-200 rounded"></div>
          <div className="h-5 w-16 bg-gray-200 rounded"></div>
        </div>

        {/* Mobile Button Placeholder */}
        <div className="sm:hidden mt-5 w-full h-10 rounded-[18px] bg-gray-200"></div>
      </div>
    </div>
  );
};

export default AdminEventSkeleton;

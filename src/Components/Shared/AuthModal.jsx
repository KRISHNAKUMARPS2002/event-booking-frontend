// src/Components/Shared/AuthModal.jsx
import React from "react";
import { RiLock2Line, RiCloseLine } from "react-icons/ri";

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      {/* Modal Container */}
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
        >
          <RiCloseLine size={24} />
        </button>

        {/* Content */}
        <div className="flex flex-col items-center text-center mt-2">
          {/* Icon Circle */}
          <div className="w-16 h-16 bg-blue-50 text-[#5b6cff] rounded-full flex items-center justify-center mb-5">
            <RiLock2Line size={32} />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Login Required
          </h3>

          <p className="text-gray-500 text-sm mb-8 leading-relaxed px-4">
            You need to be logged in to book tickets or hotels. Please sign in
            to continue.
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-3 w-full">
            <button
              onClick={onLogin}
              className="w-full py-3.5 bg-gradient-to-r from-[#5b6cff] to-[#c863f6] text-white rounded-xl font-bold text-sm hover:opacity-90 transition-opacity shadow-lg cursor-pointer"
            >
              Sign In / Sign Up
            </button>

            <button
              onClick={onClose}
              className="w-full py-3.5 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

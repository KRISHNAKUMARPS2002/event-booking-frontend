// src/components/Header/EditProfileModal.jsx
import React, { useState } from "react";
import { IoClose, IoCameraOutline } from "react-icons/io5";

function EditProfileModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "Adiiii",
    email: "example@gmail.com",
    mobile: "+123 676700xxx",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header - Gradient Top */}
        <div className="bg-linear-to-r from-[#5b6cff] to-[#c863f6] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
          >
            <IoClose size={24} />
          </button>
          <h2 className="text-xl font-bold">Edit Profile</h2>
          <p className="text-white/80 text-sm">
            Update your account information
          </p>
        </div>

        <div className="p-8">
          {/* Profile Picture Upload */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <img
                src="/assets/profile.avif"
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 shadow-md"
              />
              <label className="absolute bottom-0 right-0 bg-[#5b6cff] p-2 rounded-full border-2 border-white cursor-pointer hover:scale-110 transition-transform shadow-lg">
                <IoCameraOutline className="text-white text-lg" />
                <input type="file" className="hidden" accept="image/*" />
              </label>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5b6cff] focus:ring-2 focus:ring-[#5b6cff]/20 outline-none transition-all text-black"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5b6cff] focus:ring-2 focus:ring-[#5b6cff]/20 outline-none transition-all text-black"
                placeholder="Enter email"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
                Mobile Number
              </label>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#5b6cff] focus:ring-2 focus:ring-[#5b6cff]/20 outline-none transition-all text-black"
                placeholder="Enter mobile number"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-8">
            <button
              onClick={onClose}
              className="flex-1 py-3 text-gray-500 font-semibold hover:bg-gray-50 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              className="flex-1 py-3 bg-linear-to-r from-[#5b6cff] to-[#c863f6] text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity cursor-pointer"
              onClick={() => {
                // Add save logic here
                onClose();
              }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProfileModal;

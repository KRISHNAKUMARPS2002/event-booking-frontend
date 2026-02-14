// src/Components/AddHotelsForm/AddHotelsForm.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import CustomDropdown from "../Shared/CustomDropdown";
import axios from "../../api/axios";
import {
  FiUploadCloud,
  FiX,
  FiPlus,
  FiMapPin,
  FiFileText,
  FiType,
  FiTrash2,
  FiArrowLeft,
  FiAlertCircle,
} from "react-icons/fi";
import { MdOutlineCategory, MdOutlineConfirmationNumber } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";

const HOTEL_CATEGORIES = ["3 Star", "4 Star", "5 Star", "Resort", "Villa"];

function AddHotelsForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Main Form State
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    about: "",
    category: "",
    roomCategories: [{ name: "", price: "", rooms: "" }],
    images: [],
  });

  // --- VALIDATION ---
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Hotel name is required";
    }
    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }
    if (!formData.category) {
      newErrors.category = "Hotel category is required";
    }
    if (formData.images.length === 0) {
      newErrors.images = "At least one image is required";
    }

    // Validate room categories
    if (formData.roomCategories.length === 0) {
      newErrors.rooms = "At least one room category is required";
    } else {
      const invalidRooms = formData.roomCategories.some(
        (r) => !r.name || !r.price || !r.rooms,
      );
      if (invalidRooms) {
        newErrors.rooms =
          "All room categories must have name, price, and quantity";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleCategoryChange = (index, field, value) => {
    const updated = [...formData.roomCategories];
    updated[index][field] = value;
    setFormData({ ...formData, roomCategories: updated });
    // Clear rooms error when user starts editing
    if (errors.rooms) {
      setErrors({ ...errors, rooms: "" });
    }
  };

  const addCategory = () => {
    setFormData({
      ...formData,
      roomCategories: [
        ...formData.roomCategories,
        { name: "", price: "", rooms: "" },
      ],
    });
  };

  const removeCategory = (index) => {
    if (formData.roomCategories.length > 1) {
      const updated = formData.roomCategories.filter((_, i) => i !== index);
      setFormData({ ...formData, roomCategories: updated });
    }
  };

  const handleImageUpload = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...newFiles],
      }));
      // Clear image error
      if (errors.images) {
        setErrors({ ...errors, images: "" });
      }
    }
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleCategorySelect = (value) => {
    setFormData({ ...formData, category: value });
    if (errors.category) {
      setErrors({ ...errors, category: "" });
    }
  };

  // --- SUBMIT HANDLER ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      console.log("Form validation failed");
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();

      // Basic Info
      payload.append("hotelName", formData.name);
      payload.append("location", formData.location);
      payload.append("description", formData.about);
      payload.append("hotelCategory", formData.category);

      // Room Categories
      const roomsData = formData.roomCategories.map((r) => ({
        name: r.name,
        price: Number(r.price),
        roomsAvailable: Number(r.rooms),
      }));
      payload.append("roomCategories", JSON.stringify(roomsData));

      // Images
      formData.images.forEach((img) => {
        payload.append("mediaFiles", img);
      });

      const res = await axios.post("/api/hotels/add-hotel", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        alert("Hotel added successfully!");
        navigate("/admin/hotels");
      } else {
        alert("Failed to add hotel: " + res.data.message);
      }
    } catch (error) {
      console.error("Hotel creation failed:", error);
      alert(
        error.response?.data?.message ||
          "Failed to add hotel. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Reusable Styles
  const labelStyle = "block text-[15px] font-semibold text-[#1a1a1a] mb-2";
  const inputStyle =
    "w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-gray-700 outline-none focus:border-[#4da3ff] focus:ring-4 focus:ring-[#4da3ff]/10 transition-all placeholder-gray-400";
  const iconInputContainer = "relative flex items-center";
  const inputIcon = "absolute left-4 text-lg text-gray-400";
  const iconInputStyle = `${inputStyle} pl-11`;
  const errorStyle = "text-red-500 text-xs font-medium mt-1";

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="fixed top-0 left-0 w-full z-20">
        <Topbar />
      </div>
      <div className="hidden lg:block fixed top-[90px] left-0 w-[240px] h-[calc(100vh-90px)] z-15">
        <AdminSidebar />
      </div>

      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12">
        {/* BACK BUTTON */}
        <div className="max-w-7xl mx-auto mb-8">
          <button
            onClick={() => navigate("/admin/hotels")}
            className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-medium"
          >
            <FiArrowLeft className="text-lg" /> Back to Hotels
          </button>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* --- LEFT COLUMN (Form Inputs) --- */}
          <div className="w-full lg:w-[60%] flex flex-col gap-8">
            <div>
              <h1 className="text-3xl font-bold text-[#1a1a1a] mb-6">
                List New Hotel
              </h1>

              {/* VALIDATION ERRORS SUMMARY */}
              {Object.keys(errors).length > 0 && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex gap-3">
                  <FiAlertCircle className="text-red-500 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-red-700 mb-1">
                      Please fix the following errors:
                    </p>
                    <ul className="text-red-600 space-y-1 text-xs">
                      {Object.values(errors).map(
                        (error, idx) => error && <li key={idx}>• {error}</li>,
                      )}
                    </ul>
                  </div>
                </div>
              )}

              {/* Hotel Name */}
              <div className="mb-6">
                <label className={labelStyle}>Hotel Name *</label>
                <div className={iconInputContainer}>
                  <FiType className={inputIcon} />
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Grand Luxury Hotel"
                    className={`${iconInputStyle} ${
                      errors.name ? "border-red-500" : ""
                    }`}
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                {errors.name && <p className={errorStyle}>{errors.name}</p>}
              </div>

              {/* Location */}
              <div className="mb-6">
                <label className={labelStyle}>Location *</label>
                <div className={iconInputContainer}>
                  <FiMapPin className={inputIcon} />
                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. New York, USA"
                    className={`${iconInputStyle} ${
                      errors.location ? "border-red-500" : ""
                    }`}
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </div>
                {errors.location && (
                  <p className={errorStyle}>{errors.location}</p>
                )}
              </div>

              {/* About */}
              <div className="mb-6">
                <label className={labelStyle}>About Hotel</label>
                <div className={iconInputContainer}>
                  <FiFileText className={inputIcon} />
                  <textarea
                    name="about"
                    rows="3"
                    placeholder="Description of the property..."
                    className={`${iconInputStyle} pt-3.5 min-h-[100px]`}
                    value={formData.about}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Hotel Category Custom Dropdown */}
              <div className="mb-6">
                <label className={labelStyle}>Hotel Category *</label>
                <CustomDropdown
                  options={HOTEL_CATEGORIES}
                  value={formData.category}
                  onChange={handleCategorySelect}
                  placeholder="Select Hotel Category"
                  icon={MdOutlineCategory}
                />
                {errors.category && (
                  <p className={errorStyle}>{errors.category}</p>
                )}
              </div>

              {/* Room Categories */}
              <div>
                <label className={labelStyle}>Room Categories *</label>
                <div className="flex flex-col gap-3">
                  {formData.roomCategories.map((room, index) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row gap-3 items-start animate-fade-in"
                    >
                      <input
                        type="text"
                        placeholder="Room Name (e.g. Deluxe)"
                        className={inputStyle}
                        value={room.name}
                        onChange={(e) =>
                          handleCategoryChange(index, "name", e.target.value)
                        }
                      />
                      <div className={iconInputContainer}>
                        <FaDollarSign className={inputIcon} />
                        <input
                          type="number"
                          placeholder="Price"
                          className={`${iconInputStyle} sm:flex-1`}
                          value={room.price}
                          onChange={(e) =>
                            handleCategoryChange(index, "price", e.target.value)
                          }
                        />
                      </div>
                      <div className={iconInputContainer}>
                        <MdOutlineConfirmationNumber className={inputIcon} />
                        <input
                          type="number"
                          placeholder="Qty"
                          className={`${iconInputStyle} sm:w-24`}
                          value={room.rooms}
                          onChange={(e) =>
                            handleCategoryChange(index, "rooms", e.target.value)
                          }
                        />
                      </div>
                      {index > 0 && (
                        <button
                          type="button"
                          onClick={() => removeCategory(index)}
                          className="bg-red-50 text-red-500 p-3.5 rounded-xl hover:bg-red-100 transition-colors"
                        >
                          <FiTrash2 />
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={addCategory}
                    className="w-full sm:w-auto self-start mt-2 flex items-center gap-2 text-[#4da3ff] font-semibold bg-blue-50 px-5 py-3 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <FiPlus className="text-xl" /> Add Room Category
                  </button>

                  {errors.rooms && (
                    <p className={`${errorStyle} block`}>{errors.rooms}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN (Media & Submit) --- */}
          <div className="w-full lg:w-[40%]">
            <div className="bg-white p-8 rounded-3xl sticky top-28 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-1">
                Hotel Images *
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Add high-quality photos of your hotel
              </p>

              {/* Upload Box */}
              <div className="mb-6">
                <label className="w-full h-32 bg-[#f4f7fc] border-2 border-dashed border-[#dce4f0] rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-[#4da3ff] hover:bg-blue-50 transition-all group">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-2 group-hover:scale-110 transition-transform">
                    <FiUploadCloud className="text-xl text-[#4da3ff]" />
                  </div>
                  <span className="text-xs font-semibold text-gray-500 group-hover:text-[#4da3ff]">
                    Click to upload
                  </span>
                </label>

                {errors.images && (
                  <p className={`${errorStyle} block`}>{errors.images}</p>
                )}
              </div>

              {/* Image Previews Grid */}
              {formData.images.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mb-8 max-h-60 overflow-y-auto pr-1">
                  {formData.images.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-square rounded-xl overflow-hidden group border border-gray-100"
                    >
                      <img
                        src={URL.createObjectURL(img)}
                        alt="preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                      >
                        <FiX size={12} />
                      </button>
                      <p className="absolute bottom-1 left-1 bg-black/60 text-white text-xs px-2 py-1 rounded">
                        {i + 1}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-gray-400 mb-6">
                {formData.images.length} image
                {formData.images.length !== 1 ? "s" : ""} selected
              </p>

              {/* Submit Button */}
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-[#3b82f6] hover:bg-blue-600 disabled:bg-gray-400 text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-blue-200/50 transition-all transform active:scale-[0.98] disabled:cursor-not-allowed"
              >
                {loading ? "Adding Hotel..." : "Add Hotel"}
              </button>

              <p className="text-xs text-gray-400 mt-4 text-center">
                By submitting, you agree to our terms and conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddHotelsForm;

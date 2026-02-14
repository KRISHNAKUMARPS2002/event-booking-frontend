// src/Components/AddHotels/EditHotel.jsx

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import CustomDropdown from "../Shared/CustomDropdown";
import axios from "../../api/axios";
import {
  FiArrowLeft,
  FiPlus,
  FiTrash2,
  FiMapPin,
  FiFileText,
  FiType,
  FiAlertCircle,
} from "react-icons/fi";
import { MdOutlineCategory, MdOutlineConfirmationNumber } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";

const HOTEL_CATEGORIES = ["3 Star", "4 Star", "5 Star", "Resort", "Villa"];

function EditHotel() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [errors, setErrors] = useState({});

  // State
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    about: "",
    category: "",
    roomCategories: [],
    images: [],
    currentImagePreviews: [],
  });

  // --- FETCH DATA ON MOUNT ---
  useEffect(() => {
    const fetchHotelData = async () => {
      try {
        const res = await axios.get(`/api/hotels/${id}`);
        if (res.data.success) {
          const data = res.data.data;
          setFormData({
            name: data.hotelName,
            location: data.location,
            about: data.description || "",
            category: data.hotelCategory || "",
            roomCategories: data.roomCategories || [],
            images: [],
            currentImagePreviews: data.mediaFiles || [],
          });
        }
      } catch (error) {
        console.error("Failed to fetch hotel details", error);
        alert("Could not load hotel data.");
        navigate("/admin/hotels");
      } finally {
        setFetching(false);
      }
    };

    fetchHotelData();
  }, [id, navigate]);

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
    if (
      formData.currentImagePreviews.length === 0 &&
      formData.images.length === 0
    ) {
      newErrors.images = "At least one image is required";
    }

    if (formData.roomCategories.length === 0) {
      newErrors.rooms = "At least one room category is required";
    } else {
      const invalidRooms = formData.roomCategories.some(
        (r) => !r.name || !r.price || !r.roomsAvailable,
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
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleCategoryChange = (index, field, value) => {
    const updated = [...formData.roomCategories];
    updated[index][field] = value;
    setFormData({ ...formData, roomCategories: updated });
    if (errors.rooms) {
      setErrors({ ...errors, rooms: "" });
    }
  };

  const addCategory = () => {
    setFormData({
      ...formData,
      roomCategories: [
        ...formData.roomCategories,
        { name: "", price: "", roomsAvailable: "" },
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
        images: newFiles,
        currentImagePreviews: [],
      }));
      if (errors.images) {
        setErrors({ ...errors, images: "" });
      }
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({
      ...prev,
      images: [],
      currentImagePreviews: [],
    }));
  };

  const handleCategorySelect = (value) => {
    setFormData({ ...formData, category: value });
    if (errors.category) {
      setErrors({ ...errors, category: "" });
    }
  };

  // --- SUBMIT UPDATE ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();

      payload.append("hotelName", formData.name);
      payload.append("location", formData.location);
      payload.append("description", formData.about);
      payload.append("hotelCategory", formData.category);

      // Update room categories
      const updatedRooms = formData.roomCategories.map((r) => ({
        name: r.name,
        price: Number(r.price),
        roomsAvailable: Number(r.roomsAvailable),
      }));
      payload.append("roomCategories", JSON.stringify(updatedRooms));

      // Only append images if new ones were selected
      if (formData.images.length > 0) {
        formData.images.forEach((img) => payload.append("mediaFiles", img));
      }

      const res = await axios.put(`/api/hotels/${id}`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        alert("Hotel updated successfully!");
        navigate("/admin/hotels");
      } else {
        alert("Failed to update hotel: " + res.data.message);
      }
    } catch (error) {
      console.error("Error updating hotel:", error);
      alert(error.response?.data?.message || "Failed to update hotel.");
    } finally {
      setLoading(false);
    }
  };

  const labelStyle = "block text-[15px] font-semibold text-[#1a1a1a] mb-2";
  const inputStyle =
    "w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-gray-700 outline-none focus:border-[#4da3ff] focus:ring-4 focus:ring-[#4da3ff]/10 transition-all placeholder-gray-400";
  const iconInputContainer = "relative flex items-center";
  const inputIcon = "absolute left-4 text-lg text-gray-400";
  const iconInputStyle = `${inputStyle} pl-11`;
  const errorStyle = "text-red-500 text-xs font-medium mt-1";

  if (fetching)
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading hotel data...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="fixed top-0 left-0 w-full z-20">
        <Topbar />
      </div>
      <div className="hidden lg:block fixed top-[90px] left-0 w-[240px] h-[calc(100vh-90px)] z-15">
        <AdminSidebar />
      </div>

      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12">
        <div className="max-w-7xl mx-auto mb-8">
          <button
            onClick={() => navigate("/admin/hotels")}
            className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-medium"
          >
            <FiArrowLeft className="text-lg" /> Back to Hotels
          </button>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* --- LEFT COLUMN --- */}
          <div className="w-full lg:w-[60%] flex flex-col gap-8">
            <div>
              <h1 className="text-3xl font-bold text-[#1a1a1a] mb-6">
                Edit Hotel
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
                    className={`${iconInputStyle} pt-3.5 min-h-[100px]`}
                    value={formData.about}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Hotel Category */}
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
                        placeholder="Room Name"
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
                          value={room.roomsAvailable}
                          onChange={(e) =>
                            handleCategoryChange(
                              index,
                              "roomsAvailable",
                              e.target.value,
                            )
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

          {/* --- RIGHT COLUMN --- */}
          <div className="w-full lg:w-[40%]">
            <div className="bg-white p-8 rounded-3xl sticky top-28 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-1">
                Hotel Images *
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Update or replace hotel photos
              </p>

              {/* Upload Box - Show only if no images selected */}
              {formData.images.length === 0 &&
                formData.currentImagePreviews.length === 0 && (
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
                        ☁️
                      </div>
                      <span className="text-xs font-semibold text-gray-500 group-hover:text-[#4da3ff]">
                        Click to upload
                      </span>
                    </label>
                    {errors.images && (
                      <p className={`${errorStyle} block`}>{errors.images}</p>
                    )}
                  </div>
                )}

              {/* Show current images */}
              {formData.currentImagePreviews.length > 0 &&
                formData.images.length === 0 && (
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-3 font-medium">
                      Current Images
                    </p>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {formData.currentImagePreviews.map((img, i) => (
                        <div
                          key={i}
                          className="relative aspect-square rounded-xl overflow-hidden border border-gray-100"
                        >
                          <img
                            src={img}
                            alt={`hotel-${i}`}
                            className="w-full h-full object-cover"
                          />
                          <p className="absolute bottom-1 left-1 bg-black/60 text-white text-xs px-2 py-1 rounded">
                            {i + 1}
                          </p>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          currentImagePreviews: [],
                        }))
                      }
                      className="w-full py-2 px-4 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors"
                    >
                      Replace Images
                    </button>
                  </div>
                )}

              {/* Show new images preview */}
              {formData.images.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {formData.images.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-square rounded-xl overflow-hidden border border-gray-100"
                    >
                      <img
                        src={URL.createObjectURL(img)}
                        alt="preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage()}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full"
                      >
                        <FiTrash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-[#3b82f6] hover:bg-blue-600 disabled:bg-gray-400 text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-blue-200/50 transition-all transform active:scale-[0.98] disabled:cursor-not-allowed"
              >
                {loading ? "Updating Hotel..." : "Update Hotel"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditHotel;

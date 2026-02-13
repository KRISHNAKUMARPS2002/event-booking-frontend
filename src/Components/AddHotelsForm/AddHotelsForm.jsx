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
  FiClock,
  FiType,
  FiTrash2,
  FiArrowLeft,
} from "react-icons/fi";
import { MdOutlineCategory } from "react-icons/md";

const HOTEL_CATEGORIES = ["3 Star", "4 Star", "5 Star", "Resort", "Villa"];

function AddHotelsForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Main Form State
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    about: "",
    time: "", // Added to match image
    category: "", // Changed to empty for custom dropdown
  });

  // Room Categories State (Functionally replaces 'Special Features')
  const [roomCategories, setRoomCategories] = useState([
    { name: "", price: "", rooms: "" },
  ]);

  // Global Images State (Matches Right Column in Image)
  const [images, setImages] = useState([]);

  // --- Handlers ---

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (index, field, value) => {
    const updated = [...roomCategories];
    updated[index][field] = value;
    setRoomCategories(updated);
  };

  const addCategory = () => {
    setRoomCategories([...roomCategories, { name: "", price: "", rooms: "" }]);
  };

  const removeCategory = (index) => {
    if (roomCategories.length > 1) {
      setRoomCategories(roomCategories.filter((_, i) => i !== index));
    }
  };

  const handleImageUpload = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setImages((prev) => [...prev, ...newFiles]);
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleCategorySelect = (value) => {
    setFormData({ ...formData, category: value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = new FormData();

      // Basic Info
      payload.append("hotelName", formData.name);
      payload.append("location", formData.location);
      payload.append("description", formData.about);
      // Note: If your backend schema doesn't have 'time' or 'category', these might be ignored
      // or you need to update your schema. For now we send them.
      payload.append("checkInTime", formData.time);
      payload.append("hotelCategory", formData.category);

      // Rooms
      const roomsData = roomCategories.map((r) => ({
        name: r.name,
        price: Number(r.price),
        roomsAvailable: Number(r.rooms),
      }));
      payload.append("roomCategories", JSON.stringify(roomsData));

      // Images
      images.forEach((img) => {
        payload.append("mediaFiles", img);
      });

      const res = await axios.post("/api/hotels/add-hotel", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        navigate("/admin/hotels");
      }
    } catch (error) {
      console.error("Hotel creation failed:", error);
      alert("Failed to add hotel");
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

              {/* Hotel Name */}
              <div className="mb-6">
                <label className={labelStyle}>Hotel Name</label>
                <div className={iconInputContainer}>
                  <FiType className={inputIcon} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Grand Luxury Hotel"
                    className={iconInputStyle}
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <label className={labelStyle}>Location</label>
                <div className={iconInputContainer}>
                  <FiMapPin className={inputIcon} />
                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. New York, USA"
                    className={iconInputStyle}
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* About */}
              <div className="mb-6">
                <label className={labelStyle}>About</label>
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

              {/* Time */}
              <div className="mb-6">
                <label className={labelStyle}>Time (Check-in/out)</label>
                <div className={iconInputContainer}>
                  <FiClock className={inputIcon} />
                  <input
                    type="text"
                    name="time"
                    placeholder="e.g. 12:00 PM - 11:00 AM"
                    className={iconInputStyle}
                    value={formData.time}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Hotel Category Custom Dropdown */}
              <div className="mb-6">
                <label className={labelStyle}>Hotel Category</label>
                <CustomDropdown
                  options={HOTEL_CATEGORIES}
                  value={formData.category}
                  onChange={handleCategorySelect}
                  placeholder="Select Hotel Category"
                  icon={MdOutlineCategory}
                />
              </div>

              {/* Special Features (Room Categories) */}
              <div>
                <label className={labelStyle}>Room Categories & Features</label>
                <div className="flex flex-col gap-3">
                  {roomCategories.map((room, index) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row gap-3 items-start animate-fade-in"
                    >
                      <input
                        type="text"
                        placeholder="Room Name (e.g. Deluxe)"
                        className={`${inputStyle} sm:flex-[2]`}
                        value={room.name}
                        onChange={(e) =>
                          handleCategoryChange(index, "name", e.target.value)
                        }
                      />
                      <input
                        type="number"
                        placeholder="Price"
                        className={`${inputStyle} sm:flex-1`}
                        value={room.price}
                        onChange={(e) =>
                          handleCategoryChange(index, "price", e.target.value)
                        }
                      />
                      <input
                        type="number"
                        placeholder="Qty"
                        className={`${inputStyle} sm:w-20`}
                        value={room.rooms}
                        onChange={(e) =>
                          handleCategoryChange(index, "rooms", e.target.value)
                        }
                      />
                      {index > 0 && (
                        <button
                          onClick={() => removeCategory(index)}
                          className="bg-red-50 text-red-500 p-3.5 rounded-xl hover:bg-red-100 transition-colors"
                        >
                          <FiTrash2 />
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    onClick={addCategory}
                    className="w-full sm:w-auto self-start mt-2 flex items-center gap-2 text-[#4da3ff] font-semibold bg-blue-50 px-5 py-3 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <FiPlus className="text-xl" /> Add Another Category
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN (Media & Submit) --- */}
          <div className="w-full lg:w-[40%]">
            <div className="bg-white p-8 rounded-3xl sticky top-28 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-1">
                Media Upload
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                Add images to showcase your hotel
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
              </div>

              {/* Previews Grid */}
              {images.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mb-8 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                  {images.map((img, i) => (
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
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                      >
                        <FiX size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-blue-200/50 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Adding..." : "Add Hotel"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddHotelsForm;

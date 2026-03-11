// src/Components/AddEvent/AddEvent.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import CustomDropdown from "../Shared/CustomDropdown";
import axios from "../../api/axios";
import {
  FiArrowLeft,
  FiPlus,
  FiUploadCloud,
  FiTrash2,
  FiMapPin,
  FiCalendar,
  FiClock,
  FiMusic,
  FiDollarSign,
  FiFileText,
  FiCheckCircle,
  FiImage,
  FiHome,
} from "react-icons/fi";
import { MdOutlineConfirmationNumber } from "react-icons/md";

const EVENT_CATEGORIES = ["Music", "Festivals", "Sports", "Art"];

function AddEvent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    date: "",
    time: "",
    eventCategory: "",
    description: "",
    bookingNote: "",
    isPopular: false,
    requiresHotel: false,
    ticketType: "online",
    seatingCategories: [],
    images: [],
    stadiumMap: null,
    stadiumMapPreview: null,
  });

  // --- Handlers ---
  const addNewCategory = () => {
    setFormData({
      ...formData,
      seatingCategories: [
        ...formData.seatingCategories,
        {
          name: "",
          description: "",
          price: "",
          purchasePrice: "",
          tickets: "",
          pdfFile: null,
          isF1Mode: false,
        },
      ],
    });
  };

  const handleCategoryChange = (index, field, value) => {
    const updated = [...formData.seatingCategories];
    updated[index][field] = value;
    setFormData({ ...formData, seatingCategories: updated });
  };

  // Handle PDF upload per category
  const handleCategoryPdfUpload = (index, e) => {
    if (e.target.files && e.target.files[0]) {
      const updated = [...formData.seatingCategories];
      updated[index].pdfFile = e.target.files[0];
      setFormData({ ...formData, seatingCategories: updated });
    }
  };

  const removeCategory = (index) => {
    const updated = formData.seatingCategories.filter((_, i) => i !== index);
    setFormData({ ...formData, seatingCategories: updated });
  };

  const handleImageUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, images: [e.target.files[0]] });
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, images: [] });
  };

  const handleCategorySelect = (value) => {
    setFormData({ ...formData, eventCategory: value });
  };

  const handleStadiumMapUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        stadiumMap: e.target.files[0],
        stadiumMapPreview: URL.createObjectURL(e.target.files[0]),
      });
    }
  };

  const removeStadiumMap = () => {
    setFormData({
      ...formData,
      stadiumMap: null,
      stadiumMapPreview: null,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (formData.seatingCategories.length === 0) {
      alert("Please add at least one seating category.");
      setLoading(false);
      return;
    }

    // Validate: every category must have a PDF if ticket type is pdf
    if (formData.ticketType === "pdf") {
      const missingPdf = formData.seatingCategories.some((cat) => !cat.pdfFile);
      if (missingPdf) {
        alert(
          "For PDF Ticket type, every Seating Category must have a PDF uploaded.",
        );
        setLoading(false);
        return;
      }
    }

    const payload = new FormData();
    payload.append("eventName", formData.title);
    payload.append("location", formData.location);
    payload.append("date", formData.date);
    payload.append("time", formData.time);
    payload.append("eventCategory", formData.eventCategory);
    payload.append("description", formData.description || "");
    payload.append("bookingNote", formData.bookingNote || "");
    payload.append("isPopular", formData.isPopular);
    payload.append("requiresHotel", formData.requiresHotel);
    payload.append("ticketType", formData.ticketType);

    // 1. Append categories as clean JSON
    const cleanCategories = formData.seatingCategories.map((cat) => ({
      name: cat.name,
      description: cat.description || "",
      price: cat.price,
      purchasePrice: cat.purchasePrice || 0,
      tickets: cat.tickets,
      isF1Mode: !!cat.isF1Mode,
    }));
    payload.append("seatingCategories", JSON.stringify(cleanCategories));

    // 2. Append per-category PDFs with key `seatPdf_${index}`
    if (formData.ticketType === "pdf") {
      formData.seatingCategories.forEach((cat, index) => {
        if (cat.pdfFile) {
          payload.append(`seatPdf_${index}`, cat.pdfFile);
        }
      });
    }

    // 3. Append banner image
    formData.images.forEach((img) => payload.append("mediaFiles", img));

    if (formData.stadiumMap) {
      payload.append("stadiumMap", formData.stadiumMap);
    }

    try {
      const res = await axios.post("/api/events/add-event", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        navigate("/admin/events");
      }
    } catch (error) {
      console.error("Error adding event:", error);
      alert(error.response?.data?.message || "Failed to add event.");
    } finally {
      setLoading(false);
    }
  };

  const labelStyle = "block text-sm font-semibold text-gray-600 mb-2";
  const inputContainerStyle = "relative flex items-center";
  const iconStyle = "absolute left-4 text-lg text-indigo-400";
  const inputStyle =
    "w-full bg-[#f8f9fc] border border-transparent rounded-xl pl-12 pr-4 py-3.5 text-gray-700 placeholder-gray-400 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-200 shadow-sm";

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="fixed top-0 left-0 w-full z-20">
        <Topbar />
      </div>
      <div className="hidden lg:block fixed top-[90px] left-0 w-[240px] h-[calc(100vh-90px)] z-15">
        <AdminSidebar />
      </div>

      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12">
        <div className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate("/admin/events")}
            className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-medium"
          >
            <FiArrowLeft className="text-lg" /> Back to Events
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24"
        >
          {/* --- LEFT COLUMN --- */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              Add New Event
            </h2>
            <div className="space-y-6">
              <div>
                <label className={labelStyle}>Event Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Summer Music Festival"
                  className={inputStyle}
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className={labelStyle}>Location</label>
                <div className={inputContainerStyle}>
                  <FiMapPin className={iconStyle} />
                  <input
                    type="text"
                    required
                    placeholder="Venue or City"
                    className={inputStyle}
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelStyle}>Date</label>
                  <div className={inputContainerStyle}>
                    <FiCalendar className={iconStyle} />
                    <input
                      type="date"
                      required
                      className={inputStyle}
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className={labelStyle}>Time</label>
                  <div className={inputContainerStyle}>
                    <FiClock className={iconStyle} />
                    <input
                      type="time"
                      required
                      className={inputStyle}
                      value={formData.time}
                      onChange={(e) =>
                        setFormData({ ...formData, time: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={labelStyle}>Event Category</label>
                <CustomDropdown
                  options={EVENT_CATEGORIES}
                  value={formData.eventCategory}
                  onChange={handleCategorySelect}
                  placeholder="Select Category"
                  icon={FiMusic}
                />
              </div>

              <div>
                <label className={labelStyle}>Description</label>
                <textarea
                  placeholder="Enter event details..."
                  className="w-full bg-[#f8f9fc] border border-transparent rounded-xl px-4 py-3.5 text-gray-700 placeholder-gray-400 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-200 shadow-sm min-h-[100px]"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div>
                <label className={labelStyle}>Booking Note (Optional)</label>
                <textarea
                  placeholder="e.g. Tickets may be assigned in rows 1–4 depending on availability. Please carry valid ID proof. No refund after confirmation."
                  className="w-full bg-[#f8f9fc] border border-transparent rounded-xl px-4 py-3.5 text-gray-700 placeholder-gray-400 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-200 shadow-sm min-h-[100px]"
                  value={formData.bookingNote}
                  onChange={(e) =>
                    setFormData({ ...formData, bookingNote: e.target.value })
                  }
                />
                <p className="text-xs text-gray-400 mt-1 ml-1">
                  This will be shown to users before booking.
                </p>
              </div>

              <div className="flex flex-col gap-3 bg-[#f8f9fc] p-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="isPopular"
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                    checked={formData.isPopular}
                    onChange={(e) =>
                      setFormData({ ...formData, isPopular: e.target.checked })
                    }
                  />
                  <label
                    htmlFor="isPopular"
                    className="text-sm font-semibold text-gray-700 cursor-pointer"
                  >
                    Mark as Popular Event
                  </label>
                </div>
                <div className="flex items-start gap-3 border-t border-gray-200 pt-3">
                  <input
                    type="checkbox"
                    id="requiresHotel"
                    className="w-5 h-5 text-pink-600 rounded focus:ring-pink-500 border-gray-300 mt-0.5"
                    checked={formData.requiresHotel}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        requiresHotel: e.target.checked,
                      })
                    }
                  />
                  <div className="flex-1">
                    <label
                      htmlFor="requiresHotel"
                      className="text-sm font-semibold text-gray-700 cursor-pointer flex items-center gap-2"
                    >
                      <FiHome className="text-pink-500" />
                      Requires Hotel Booking?
                    </label>
                    <p className="text-xs font-normal text-gray-500 mt-1">
                      Users must have a valid hotel booking to purchase tickets
                      for this event
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN --- */}
          <div>
            {/* Ticket Type Selector */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Ticket Delivery Method
              </h2>
              <div className="flex gap-4 mb-4">
                <label
                  className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.ticketType === "online"
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-gray-200 text-gray-500 hover:border-indigo-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="ticketType"
                    value="online"
                    checked={formData.ticketType === "online"}
                    onChange={(e) =>
                      setFormData({ ...formData, ticketType: e.target.value })
                    }
                    className="hidden"
                  />
                  <FiCheckCircle /> Online App Ticket
                </label>
                <label
                  className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.ticketType === "pdf"
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-gray-200 text-gray-500 hover:border-indigo-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="ticketType"
                    value="pdf"
                    checked={formData.ticketType === "pdf"}
                    onChange={(e) =>
                      setFormData({ ...formData, ticketType: e.target.value })
                    }
                    className="hidden"
                  />
                  <FiFileText /> PDF Attachment
                </label>
              </div>

              {/* CHANGED: Info note only — no global PDF upload here anymore */}
              {formData.ticketType === "pdf" && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-800 font-medium leading-relaxed">
                    <span className="block font-semibold mb-1">
                      ℹ️ Note on PDF Uploads:
                    </span>
                    Upload a separate PDF for{" "}
                    <strong>each seating category</strong> below. The number of
                    available tickets will be auto-set based on the page count
                    of each PDF.
                  </p>
                </div>
              )}
            </div>

            {/* Seating Categories */}
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Seating & Pricing
            </h2>
            <div className="space-y-6">
              {formData.seatingCategories.length === 0 ? (
                <p className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                  No seating categories added yet. Click below to add one!
                </p>
              ) : (
                formData.seatingCategories.map((cat, index) => (
                  <div
                    key={index}
                    className="space-y-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm relative"
                  >
                    <button
                      type="button"
                      onClick={() => removeCategory(index)}
                      className="absolute top-2 right-2 text-red-400 p-2 hover:bg-red-50 hover:text-red-500 rounded-full transition-all"
                    >
                      <FiTrash2 />
                    </button>

                    <div>
                      <label className={labelStyle}>Category Name</label>
                      <input
                        type="text"
                        placeholder="e.g., VIP, Gold, Standard"
                        className="w-full bg-[#f8f9fc] border border-transparent rounded-lg px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:bg-white focus:border-indigo-100 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                        value={cat.name}
                        onChange={(e) =>
                          handleCategoryChange(index, "name", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label className={labelStyle}>
                        Category Description (Optional)
                      </label>
                      <textarea
                        placeholder="e.g., Front-row premium seating with complimentary drinks"
                        className="w-full bg-[#f8f9fc] border border-transparent rounded-lg px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:bg-white focus:border-indigo-100 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all min-h-[80px]"
                        value={cat.description || ""}
                        onChange={(e) =>
                          handleCategoryChange(
                            index,
                            "description",
                            e.target.value,
                          )
                        }
                      />
                    </div>

                    <div className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-3">
                      <input
                        type="checkbox"
                        checked={!!cat.isF1Mode}
                        onChange={(e) =>
                          handleCategoryChange(
                            index,
                            "isF1Mode",
                            e.target.checked,
                          )
                        }
                        className="w-5 h-5 text-red-600 rounded focus:ring-red-500 border-gray-300 mt-0.5"
                      />
                      <div>
                        <label className="text-sm font-semibold text-red-700 cursor-pointer">
                          Enable F1 Theme Mode
                        </label>
                        <p className="text-xs text-red-600 mt-1">
                          This category will get an F1-style UI theme on the
                          customer side.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/*  SELLING PRICE */}
                      <div>
                        <label className={labelStyle}>Selling Price (₹)</label>
                        <div className={inputContainerStyle}>
                          <FiDollarSign className={iconStyle} />
                          <input
                            type="number"
                            placeholder="0.00"
                            className={inputStyle}
                            value={cat.price}
                            onChange={(e) =>
                              handleCategoryChange(
                                index,
                                "price",
                                e.target.value,
                              )
                            }
                          />
                        </div>
                      </div>

                      {/* PURCHASE PRICE */}
                      <div>
                        <label className={labelStyle}>Purchase Cost (₹)</label>
                        <div className={inputContainerStyle}>
                          <FiDollarSign className={iconStyle} />
                          <input
                            type="number"
                            placeholder="0.00"
                            className={inputStyle}
                            value={cat.purchasePrice || ""}
                            onChange={(e) =>
                              handleCategoryChange(
                                index,
                                "purchasePrice",
                                e.target.value,
                              )
                            }
                          />
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1 ml-1">
                          *For internal profit calculation
                        </p>
                      </div>

                      {/* QUANTITY */}
                      {formData.ticketType === "online" && (
                        <div>
                          <label className={labelStyle}>Quantity</label>
                          <div className={inputContainerStyle}>
                            <MdOutlineConfirmationNumber
                              className={iconStyle}
                            />
                            <input
                              type="number"
                              placeholder="0"
                              className={inputStyle}
                              value={cat.tickets}
                              onChange={(e) =>
                                handleCategoryChange(
                                  index,
                                  "tickets",
                                  e.target.value,
                                )
                              }
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Per-category PDF upload */}
                    {formData.ticketType === "pdf" && (
                      <div className="mt-2 pt-3 border-t border-gray-100">
                        <label className="block text-sm font-semibold text-indigo-600 mb-2">
                          Upload PDF Tickets for "{cat.name || "this category"}"
                        </label>
                        <div className="relative">
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => handleCategoryPdfUpload(index, e)}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                          />
                          <FiUploadCloud className="absolute top-2.5 right-3 text-gray-400" />
                        </div>
                        {cat.pdfFile ? (
                          <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                            <FiCheckCircle /> {cat.pdfFile.name}{" "}
                            <span className="text-gray-400">
                              (Qty auto-set from pages)
                            </span>
                          </p>
                        ) : (
                          <p className="text-xs text-red-400 mt-1">
                            * Required for PDF ticket type
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}

              <button
                type="button"
                onClick={addNewCategory}
                className="text-indigo-600 text-sm font-semibold flex items-center gap-1.5 hover:text-indigo-700 hover:underline transition-all"
              >
                <FiPlus className="text-lg" /> Add Seating Category
              </button>

              {/* Event Banner */}
              <div className="mt-8 pt-6 border-t border-dashed border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  Event Banner
                </h3>
                <p className="text-xs text-gray-500 mb-5">
                  Upload a high-quality cover image for your event
                </p>
                <div className="flex flex-wrap gap-4">
                  {formData.images.length === 0 && (
                    <label className="w-full h-40 bg-gray-50 border-2 border-dashed border-indigo-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-50 hover:border-indigo-400 transition-all group">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageUpload}
                      />
                      <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                        <FiImage className="text-2xl text-indigo-500" />
                      </div>
                      <span className="text-sm font-semibold text-indigo-600 group-hover:text-indigo-800">
                        Click to upload banner
                      </span>
                      <span className="text-xs text-gray-400 mt-1">
                        PNG, JPG up to 5MB
                      </span>
                    </label>
                  )}
                  {formData.images.length > 0 && (
                    <div className="w-full h-48 rounded-2xl overflow-hidden relative group shadow-md border border-gray-100">
                      <img
                        src={URL.createObjectURL(formData.images[0])}
                        alt="preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={removeImage}
                          className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-red-600 shadow-lg flex items-center gap-2"
                        >
                          <FiTrash2 /> Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-dashed border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  Stadium Map
                </h3>
                <p className="text-xs text-gray-500 mb-5">
                  Upload a seating/stadium map image for this event
                </p>

                {!formData.stadiumMapPreview ? (
                  <label className="w-full h-40 bg-gray-50 border-2 border-dashed border-red-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-red-50 hover:border-red-400 transition-all group">
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleStadiumMapUpload}
                    />
                    <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                      <FiImage className="text-2xl text-red-500" />
                    </div>
                    <span className="text-sm font-semibold text-red-600">
                      Click to upload stadium map
                    </span>
                    <span className="text-xs text-gray-400 mt-1">
                      PNG, JPG up to 5MB
                    </span>
                  </label>
                ) : (
                  <div className="w-full h-48 rounded-2xl overflow-hidden relative group shadow-md border border-gray-100">
                    <img
                      src={formData.stadiumMapPreview}
                      alt="stadium map preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={removeStadiumMap}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-red-600 shadow-lg flex items-center gap-2"
                      >
                        <FiTrash2 /> Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-lg font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-200 mt-8 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Publishing..." : "Publish Event"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEvent;

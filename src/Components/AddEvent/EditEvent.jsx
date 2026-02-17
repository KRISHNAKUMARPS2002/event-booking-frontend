// src/Components/AddEvent/EditEvent.jsx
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
  FiCalendar,
  FiClock,
  FiMusic,
  FiDollarSign,
  FiFileText,
  FiCheckCircle,
  FiImage,
  FiAlertCircle,
  FiHome,
} from "react-icons/fi";
import {
  MdOutlineEventSeat,
  MdOutlineConfirmationNumber,
} from "react-icons/md";

const EVENT_CATEGORIES = ["Music", "Festivals", "Sports", "Art"];

function EditEvent() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // State
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    date: "",
    time: "",
    eventCategory: "",
    description: "",
    isPopular: false,
    requiresHotel: false,
    ticketType: "online",
    seatingCategories: [],
    images: [],
    currentImagePreview: null,
    ticketPdf: null,
    existingPdfUrl: null,
    masterPdfUrl: null,
  });

  // --- FETCH DATA ON MOUNT ---
  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await axios.get(`/api/events/${id}`);
        if (res.data.success) {
          const data = res.data.data;

          setFormData({
            title: data.eventName,
            location: data.location,
            date: data.date,
            time: data.time,
            eventCategory: data.eventCategory,
            description: data.description || "",
            isPopular: data.isPopular,
            requiresHotel: data.requiresHotel || false,
            ticketType: data.ticketType,
            seatingCategories: data.seatingCategories,
            images: [],
            currentImagePreview: data.mediaFiles?.[0] || null,
            ticketPdf: null,
            existingPdfUrl: data.ticketPdf || null,
            masterPdfUrl: data.masterPdfUrl || null,
          });
        }
      } catch (error) {
        console.error("Failed to fetch event details", error);
        alert("Could not load event data.");
        navigate("/admin/events");
      } finally {
        setFetching(false);
      }
    };
    fetchEventData();
  }, [id, navigate]);

  // --- HANDLERS ---
  const addNewCategory = () => {
    setFormData({
      ...formData,
      seatingCategories: [
        ...formData.seatingCategories,
        { name: "", price: "", tickets: "" },
      ],
    });
  };

  const handleCategoryChange = (index, field, value) => {
    const updated = [...formData.seatingCategories];
    updated[index][field] = value;
    setFormData({ ...formData, seatingCategories: updated });
  };

  const removeCategory = (index) => {
    const updated = formData.seatingCategories.filter((_, i) => i !== index);
    setFormData({ ...formData, seatingCategories: updated });
  };

  const handleImageUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        images: [e.target.files[0]],
        currentImagePreview: URL.createObjectURL(e.target.files[0]),
      });
    }
  };

  const removeImage = () => {
    setFormData({ ...formData, images: [], currentImagePreview: null });
  };

  const handlePdfUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, ticketPdf: e.target.files[0] });
    }
  };

  const handleCategorySelect = (value) => {
    setFormData({ ...formData, eventCategory: value });
  };

  // --- SUBMIT UPDATE ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = new FormData();
    payload.append("eventName", formData.title);
    payload.append("location", formData.location);
    payload.append("date", formData.date);
    payload.append("time", formData.time);
    payload.append("eventCategory", formData.eventCategory);
    payload.append("description", formData.description);
    payload.append("isPopular", formData.isPopular);
    payload.append("requiresHotel", formData.requiresHotel);
    payload.append("ticketType", formData.ticketType);

    // Only append PDF if a NEW one was selected
    if (formData.ticketType === "pdf" && formData.ticketPdf) {
      payload.append("ticketPdf", formData.ticketPdf);
    }

    payload.append(
      "seatingCategories",
      JSON.stringify(formData.seatingCategories),
    );

    if (formData.images.length > 0) {
      formData.images.forEach((img) => payload.append("mediaFiles", img));
    }

    try {
      const res = await axios.put(`/api/events/update-event/${id}`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        alert("Event updated successfully!");
        navigate("/admin/events");
      }
    } catch (error) {
      console.error("Error updating event:", error);
      alert("Failed to update event.");
    } finally {
      setLoading(false);
    }
  };

  const labelStyle = "block text-sm font-semibold text-gray-600 mb-2";
  const inputContainerStyle = "relative flex items-center";
  const iconStyle = "absolute left-4 text-lg text-indigo-400";
  const inputStyle =
    "w-full bg-[#f8f9fc] border border-transparent rounded-xl pl-12 pr-4 py-3.5 text-gray-700 placeholder-gray-400 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-200 shadow-sm";

  if (fetching)
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        Loading Event Data...
      </div>
    );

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
              Edit Event
            </h2>
            <div className="space-y-6">
              <div>
                <label className={labelStyle}>Event Name</label>
                <input
                  type="text"
                  required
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
                  icon={FiMusic}
                />
              </div>

              <div>
                <label className={labelStyle}>Description</label>
                <textarea
                  className="w-full bg-[#f8f9fc] border border-transparent rounded-xl px-4 py-3.5 text-gray-700 placeholder-gray-400 focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all duration-200 shadow-sm min-h-[100px]"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              {/* EVENT OPTIONS SECTION */}
              <div className="flex flex-col gap-3 bg-[#f8f9fc] p-4 rounded-xl">
                {/* Popular Event */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="isPopular"
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                    checked={formData.isPopular}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        isPopular: e.target.checked,
                      })
                    }
                  />
                  <label
                    htmlFor="isPopular"
                    className="text-sm font-semibold text-gray-700 cursor-pointer"
                  >
                    Mark as Popular Event
                  </label>
                </div>

                {/* Hotel Mandatory */}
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

              {/* PDF WARNING & UPLOAD SECTION */}
              {formData.ticketType === "pdf" && (
                <div className="animate-fade-in space-y-3">
                  {/* Info Box for PDF Splitting */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-800 font-medium leading-relaxed">
                      <span className="block font-semibold mb-1">
                        📋 How PDF Splitting Works:
                      </span>
                      If you upload a PDF with <strong>10 pages</strong>, the
                      system will automatically create{" "}
                      <strong>10 individual tickets</strong>. When a user buys a
                      ticket, they receive exactly one page from this file as
                      their unique ticket.
                    </p>
                  </div>

                  {/* Warning if PDF Exists */}
                  {formData.existingPdfUrl && !formData.ticketPdf && (
                    <div className="flex items-start gap-2 text-xs text-indigo-700 bg-white p-3 rounded-lg border border-indigo-100 shadow-sm">
                      <FiAlertCircle className="text-base shrink-0 mt-0.5" />
                      <p>
                        <strong>Current PDF active.</strong> <br />
                        Uploading a new file will <u>permanently replace</u> the
                        existing ticket and all split pages.
                      </p>
                    </div>
                  )}

                  <label className="block text-sm font-semibold text-gray-600">
                    {formData.existingPdfUrl
                      ? "Replace PDF Ticket"
                      : "Upload PDF Ticket"}
                  </label>

                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handlePdfUpload}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                  />

                  {formData.ticketPdf && (
                    <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                      <FiCheckCircle /> New File Selected:{" "}
                      {formData.ticketPdf.name}
                    </p>
                  )}
                </div>
              )}

              {/* Warning if switching to Online */}
              {formData.ticketType === "online" && formData.existingPdfUrl && (
                <div className="animate-fade-in bg-red-50 p-4 rounded-xl border border-red-100 mt-4">
                  <div className="flex items-start gap-2 text-xs text-red-700">
                    <FiAlertCircle className="text-base shrink-0 mt-0.5" />
                    <p>
                      <strong>Warning:</strong> Saving as "Online App Ticket"
                      will <u>delete the existing PDF</u> and all split ticket
                      pages from storage permanently.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Seating & Pricing
            </h2>
            <div className="space-y-6">
              {formData.seatingCategories.map((cat, index) => (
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
                      className="w-full bg-[#f8f9fc] border border-transparent rounded-lg px-3 py-2 text-sm text-gray-700"
                      value={cat.name}
                      onChange={(e) =>
                        handleCategoryChange(index, "name", e.target.value)
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelStyle}>Price (₹)</label>
                      <input
                        type="number"
                        className={inputStyle}
                        value={cat.price}
                        onChange={(e) =>
                          handleCategoryChange(index, "price", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className={labelStyle}>Quantity</label>
                      <input
                        type="number"
                        className={inputStyle}
                        value={cat.tickets || cat.ticketsAvailable}
                        onChange={(e) =>
                          handleCategoryChange(index, "tickets", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={addNewCategory}
                className="text-indigo-600 text-sm font-semibold flex items-center gap-1.5 hover:text-indigo-700 hover:underline transition-all"
              >
                <FiPlus className="text-lg" /> Add Seating Category
              </button>

              {/* --- EVENT BANNER SECTION --- */}
              <div className="mt-8 pt-6 border-t border-dashed border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  Event Banner
                </h3>
                <div className="flex flex-wrap gap-4">
                  {!formData.currentImagePreview && (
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
                      <span className="text-sm font-semibold text-indigo-600">
                        Click to replace banner
                      </span>
                    </label>
                  )}
                  {formData.currentImagePreview && (
                    <div className="w-full h-48 rounded-2xl overflow-hidden relative group shadow-md border border-gray-100">
                      <img
                        src={formData.currentImagePreview}
                        alt="preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={removeImage}
                          className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-red-600 shadow-lg flex items-center gap-2"
                        >
                          <FiTrash2 /> Remove/Replace
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-lg font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-200 mt-8 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Updating..." : "Update Event"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditEvent;

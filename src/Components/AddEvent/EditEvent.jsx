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
  FiDownload,
  FiX,
} from "react-icons/fi";
import { MdOutlineConfirmationNumber } from "react-icons/md";

const EVENT_CATEGORIES = ["Music", "Festivals", "Sports", "Art"];

function EditEvent() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // FIX #1: Initial state is now safe - no reference to 'data' variable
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
    stadiumMap: null,
    stadiumMapPreview: null,
    seatingCategories: [],
    images: [],
    currentImagePreview: null,
    // FIX #6: Added explicit removal flags
    removeCurrentImage: false,
    removeCurrentStadiumMap: false,
  });

  // --- FETCH DATA ON MOUNT ---
  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const res = await axios.get(`/api/events/${id}`);
        if (res.data.success) {
          const data = res.data.data;

          // FIX #3: Now properly includes stadiumMapUrl in fetched state
          // FIX #13: Also setting currentImagePreview and stadiumMapPreview correctly
          setFormData({
            title: data.eventName,
            location: data.location,
            date: data.date,
            time: data.time,
            eventCategory: data.eventCategory,
            description: data.description || "",
            bookingNote: data.bookingNote || "",
            isPopular: data.isPopular,
            requiresHotel: data.requiresHotel || false,
            ticketType: data.ticketType,
            stadiumMap: null,
            stadiumMapPreview: data.stadiumMapUrl || null,
            seatingCategories: data.seatingCategories.map((cat) => ({
              ...cat,
              description: cat.description || "",
              purchasePrice: cat.purchasePrice || 0,
              isF1Mode: cat.isF1Mode || false,
              existingPdfTickets: cat.pdfTickets || [],
              existingMasterPdf: cat.masterPdfUrl || null,
              pdfFile: null,
            })),
            images: [],
            currentImagePreview: data.mediaFiles?.[0] || null,
            removeCurrentImage: false,
            removeCurrentStadiumMap: false,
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
        {
          name: "",
          description: "",
          price: "",
          purchasePrice: "",
          tickets: "",
          pdfFile: null,
          existingPdfTickets: [],
          existingMasterPdf: null,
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

  // Per-category PDF upload handler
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

  // --- DELETE INDIVIDUAL TICKET (API CALL) ---
  const deleteIndividualTicket = async (categoryIndex, ticketId) => {
    if (
      !window.confirm(
        "Are you sure? This will permanently delete this specific ticket.",
      )
    )
      return;

    try {
      const categoryId = formData.seatingCategories[categoryIndex]._id;
      if (!categoryId) return;

      const res = await axios.delete(
        `/api/events/delete-ticket/${id}/${categoryId}/${ticketId}`,
      );

      if (res.data.success) {
        const updatedCategories = [...formData.seatingCategories];
        const cat = updatedCategories[categoryIndex];
        cat.existingPdfTickets = res.data.data.pdfTickets;
        cat.ticketsAvailable = res.data.data.ticketsAvailable;
        setFormData({ ...formData, seatingCategories: updatedCategories });
      }
    } catch (error) {
      console.error("Failed to delete ticket", error);
      alert("Failed to delete ticket");
    }
  };

  const handleImageUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        images: [e.target.files[0]],
        currentImagePreview: URL.createObjectURL(e.target.files[0]),
        removeCurrentImage: false, // Reset removal flag when uploading new
      });
    }
  };

  // FIX #6: Updated removeImage to use explicit flag
  const removeImage = () => {
    setFormData({
      ...formData,
      images: [],
      currentImagePreview: null,
      removeCurrentImage: true,
    });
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
        removeCurrentStadiumMap: false, // Reset removal flag when uploading new
      });
    }
  };

  // FIX #6: Updated removeStadiumMap to use explicit flag
  const removeStadiumMap = () => {
    setFormData({
      ...formData,
      stadiumMap: null,
      stadiumMapPreview: null,
      removeCurrentStadiumMap: true,
    });
  };

  // --- SUBMIT UPDATE ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // FIX #8: Validation when switching to PDF
      if (formData.seatingCategories.length === 0) {
        alert("Please add at least one seating category.");
        setLoading(false);
        return;
      }

      if (formData.ticketType === "pdf") {
        const hasInvalidCategory = formData.seatingCategories.some((cat) => {
          const hasExistingPdf = !!cat.existingMasterPdf;
          const hasNewPdf = !!cat.pdfFile;
          return !hasExistingPdf && !hasNewPdf;
        });

        if (hasInvalidCategory) {
          alert(
            "For PDF Ticket type, each seating category must already have a PDF or a new PDF must be uploaded.",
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
      payload.append("description", formData.description);
      payload.append("bookingNote", formData.bookingNote || "");
      payload.append("isPopular", formData.isPopular);
      payload.append("requiresHotel", formData.requiresHotel);
      payload.append("ticketType", formData.ticketType);

      const cleanCategories = formData.seatingCategories.map((cat) => ({
        _id: cat._id,
        name: cat.name,
        description: cat.description || "",
        price: cat.price,
        purchasePrice: cat.purchasePrice || 0,
        tickets: cat.tickets || cat.ticketsAvailable,
        isF1Mode: !!cat.isF1Mode,
      }));
      payload.append("seatingCategories", JSON.stringify(cleanCategories));

      if (formData.ticketType === "pdf") {
        // FIX #7: Use category _id for more stable matching (when available)
        formData.seatingCategories.forEach((cat, index) => {
          if (cat.pdfFile) {
            payload.append(`seatPdf_${cat._id || index}`, cat.pdfFile);
          }
        });
      }

      if (formData.images.length > 0) {
        formData.images.forEach((img) => payload.append("mediaFiles", img));
      }

      // FIX #6: Append removal flags
      payload.append("removeCurrentImage", formData.removeCurrentImage);
      payload.append(
        "removeCurrentStadiumMap",
        formData.removeCurrentStadiumMap,
      );

      if (formData.stadiumMap) {
        payload.append("stadiumMap", formData.stadiumMap);
      }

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
                      <FiHome className="text-pink-500" /> Requires Hotel
                      Booking?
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
            {/* Ticket Type */}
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

              {formData.ticketType === "pdf" && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-800 font-medium leading-relaxed">
                    <span className="block font-semibold mb-1">
                      ℹ️ Per-Category PDF Management:
                    </span>
                    Each seating category has its own PDF ticket pool below.
                    Upload a new PDF to replace all tickets for that category,
                    or delete individual tickets from the existing list.
                  </p>
                </div>
              )}

              {/* Warning if switching from pdf to online */}
              {formData.ticketType === "online" &&
                formData.seatingCategories.some((c) => c.existingMasterPdf) && (
                  <div className="animate-fade-in bg-red-50 p-4 rounded-xl border border-red-100 mt-4">
                    <div className="flex items-start gap-2 text-xs text-red-700">
                      <FiAlertCircle className="text-base shrink-0 mt-0.5" />
                      <p>
                        <strong>Warning:</strong> Saving as "Online App Ticket"
                        will <u>permanently delete all category PDFs</u> and
                        split ticket pages from storage.
                      </p>
                    </div>
                  </div>
                )}
            </div>

            {/* Seating Categories */}
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Seating & Pricing
            </h2>
            <div className="space-y-6">
              {formData.seatingCategories.map((cat, index) => (
                <div
                  key={index}
                  className="space-y-4 p-5 bg-white rounded-2xl border border-gray-200 shadow-sm relative"
                >
                  <button
                    type="button"
                    onClick={() => removeCategory(index)}
                    className="absolute top-2 right-2 text-red-400 p-2 hover:bg-red-50 hover:text-red-500 rounded-full transition-all"
                  >
                    <FiTrash2 />
                  </button>

                  {/* Category Name */}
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

                  {/* Pricing Grid  */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelStyle}>Selling Price (₹)</label>
                      <div className={inputContainerStyle}>
                        <FiDollarSign className={iconStyle} />
                        <input
                          type="number"
                          className={inputStyle}
                          value={cat.price}
                          onChange={(e) =>
                            handleCategoryChange(index, "price", e.target.value)
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelStyle}>Purchase Cost (₹)</label>
                      <div className={inputContainerStyle}>
                        <FiDollarSign className={iconStyle} />
                        <input
                          type="number"
                          className={inputStyle}
                          value={cat.purchasePrice}
                          onChange={(e) =>
                            handleCategoryChange(
                              index,
                              "purchasePrice",
                              e.target.value,
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>

                  {/* FIX #5: F1 Mode checkbox is now properly inside category card */}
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

                  {/* Manual Quantity — only for online tickets */}
                  {formData.ticketType === "online" && (
                    <div>
                      <label className={labelStyle}>Quantity</label>
                      <div className={inputContainerStyle}>
                        <MdOutlineConfirmationNumber className={iconStyle} />
                        <input
                          type="number"
                          className={inputStyle}
                          value={cat.tickets || cat.ticketsAvailable}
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

                  {/* PDF MANAGEMENT SECTION — per category */}
                  {formData.ticketType === "pdf" && (
                    <div className="mt-4 border-t border-gray-100 pt-4">
                      <h4 className="font-bold text-gray-700 text-sm mb-3 flex items-center gap-2">
                        <FiFileText className="text-indigo-500" /> PDF Ticket
                        Management
                      </h4>

                      {/* Upload New / Replace PDF */}
                      <div className="mb-4">
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">
                          {cat.existingMasterPdf
                            ? "Upload New PDF (Replaces All Existing Tickets)"
                            : "Upload PDF Tickets for this Category"}
                        </label>

                        {cat.existingMasterPdf && !cat.pdfFile && (
                          <div className="flex items-start gap-2 text-xs text-indigo-700 bg-indigo-50 p-2 rounded-lg border border-indigo-100 mb-2">
                            <FiAlertCircle className="shrink-0 mt-0.5" />
                            <p>
                              A PDF is currently active. Uploading a new one
                              will replace all existing tickets for this
                              category.
                            </p>
                          </div>
                        )}

                        <input
                          type="file"
                          accept="application/pdf"
                          onChange={(e) => handleCategoryPdfUpload(index, e)}
                          className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                        />
                        {cat.pdfFile && (
                          <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                            <FiCheckCircle /> New file selected:{" "}
                            {cat.pdfFile.name}
                            <span className="text-gray-400">
                              (Qty auto-set from pages)
                            </span>
                          </p>
                        )}
                      </div>

                      {/* Existing Individual Ticket List */}
                      {cat.existingPdfTickets &&
                      cat.existingPdfTickets.length > 0 ? (
                        <div className="bg-gray-50 rounded-lg p-3 max-h-48 overflow-y-auto">
                          <p className="text-xs font-bold text-gray-500 mb-2 sticky top-0 bg-gray-50">
                            Existing Tickets ({cat.existingPdfTickets.length}) —{" "}
                            <span className="text-green-600">
                              {
                                cat.existingPdfTickets.filter(
                                  (t) => t.status === "available",
                                ).length
                              }{" "}
                              available
                            </span>
                            {" / "}
                            <span className="text-red-500">
                              {
                                cat.existingPdfTickets.filter(
                                  (t) => t.status === "sold",
                                ).length
                              }{" "}
                              sold
                            </span>
                          </p>
                          <div className="space-y-2">
                            {cat.existingPdfTickets.map((ticket, tIndex) => (
                              <div
                                key={ticket._id || tIndex}
                                className="flex items-center justify-between bg-white p-2 rounded border border-gray-200 shadow-sm"
                              >
                                <div className="flex items-center gap-2">
                                  <div
                                    className={`w-2 h-2 rounded-full ${
                                      ticket.status === "sold"
                                        ? "bg-red-500"
                                        : "bg-green-500"
                                    }`}
                                  />
                                  <span className="text-xs font-medium text-gray-700">
                                    Ticket #{ticket.pageNumber}
                                  </span>
                                  <span className="text-[10px] uppercase tracking-wider text-gray-400">
                                    ({ticket.status})
                                  </span>
                                </div>
                                <div className="flex gap-2">
                                  <a
                                    href={ticket.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-400 hover:text-blue-600"
                                    title="View/Download Ticket"
                                  >
                                    <FiDownload />
                                  </a>
                                  {/* Only allow deleting unsold tickets */}
                                  {ticket.status === "available" && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        deleteIndividualTicket(
                                          index,
                                          ticket._id,
                                        )
                                      }
                                      className="text-red-400 hover:text-red-600"
                                      title="Delete this ticket"
                                    >
                                      <FiX />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-gray-400 italic">
                          No existing tickets found for this category.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}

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
                <div className="flex flex-wrap gap-4 mt-4">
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
                      <span className="text-sm font-semibold text-indigo-600 group-hover:text-indigo-800">
                        Click to replace banner
                      </span>
                      <span className="text-xs text-gray-400 mt-1">
                        PNG, JPG up to 5MB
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

              {/* FIX #4: Stadium Map UI section is now complete */}
              <div className="mt-8 pt-6 border-t border-dashed border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  Stadium Map
                </h3>
                <p className="text-xs text-gray-500 mb-5">
                  Upload or replace the seating/stadium map image for this event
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
                        <FiTrash2 /> Remove / Replace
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

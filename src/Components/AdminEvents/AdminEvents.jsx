// src/Components/AdminEvents/AdminEvents.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import Topbar from "../../pages/Topbar/Topbar";
import AdminSidebar from "../../pages/AdminSidebar/AdminSidebar";
import AdminEventSkeleton from "./AdminEventSkeleton";
import Pagination from "../Shared/Pagination";
import ConfirmationModal from "../Shared/ConfirmationModal";
import {
  FiEdit,
  FiTrash2,
  FiBarChart2,
  FiMapPin,
  FiClock,
  FiTrendingUp,
  FiX,
  FiDownload,
  FiInfo,
  FiCheckCircle,
  FiHome,
} from "react-icons/fi";
import { FaTicketAlt } from "react-icons/fa";
import { SlCalender, SlNotebook, SlClock, SlUserFollow } from "react-icons/sl";
import { LuClock3 } from "react-icons/lu";

// --- INTERNAL MODAL COMPONENT ---
const EventDetailsModal = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl animate-fade-in-up overflow-hidden flex flex-col">
        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1 scrollbar-hide">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white text-gray-600 transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <FiX size={20} />
          </button>

          {/* Banner Image */}
          <div className="relative h-48 sm:h-64 w-full shrink-0">
            <img
              src={event.mediaFiles?.[0] || "/assets/picture.jpg"}
              alt={event.eventName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="bg-[#ff5c97] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {event.eventCategory}
                </span>
                {event.isPopular && (
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <FiTrendingUp /> Popular
                  </span>
                )}
                {event.requiresHotel && (
                  <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <FiHome /> Hotel Required
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                {event.eventName}
              </h2>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Key Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg shrink-0">
                  <SlCalender size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Date
                  </p>
                  <p className="text-gray-800 font-medium text-sm">
                    {new Date(event.date).toDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-pink-100 text-pink-600 rounded-lg shrink-0">
                  <FiClock size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Time
                  </p>
                  <p className="text-gray-800 font-medium text-sm">
                    {event.time}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg shrink-0">
                  <FiMapPin size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Location
                  </p>
                  <p className="text-gray-800 font-medium text-sm">
                    {event.location}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0">
                  <FaTicketAlt size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase">
                    Ticket Type
                  </p>
                  <p className="text-gray-800 font-medium text-sm capitalize flex items-center gap-1">
                    {event.ticketType}
                    {event.ticketType === "pdf" &&
                      (event.masterPdfUrl || event.ticketPdf) && (
                        <a
                          href={event.masterPdfUrl || event.ticketPdf}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-600 hover:text-indigo-800 ml-2 font-semibold underline"
                        >
                          View PDF
                        </a>
                      )}
                  </p>
                </div>
              </div>
            </div>

            {/* PDF Tickets Info */}
            {event.ticketType === "pdf" && event.pdfTickets && (
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <h3 className="text-sm font-bold text-blue-900 mb-2">
                  📋 PDF Tickets Status
                </h3>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-blue-700 font-semibold">Total Pages</p>
                    <p className="text-lg font-bold text-blue-900">
                      {event.pdfTickets.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-700 font-semibold">Available</p>
                    <p className="text-lg font-bold text-green-600">
                      {
                        event.pdfTickets.filter((t) => t.status === "available")
                          .length
                      }
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-700 font-semibold">Sold</p>
                    <p className="text-lg font-bold text-orange-600">
                      {
                        event.pdfTickets.filter((t) => t.status === "sold")
                          .length
                      }
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-700 font-semibold">Sold Rate</p>
                    <p className="text-lg font-bold text-indigo-600">
                      {Math.round(
                        (event.pdfTickets.filter((t) => t.status === "sold")
                          .length /
                          event.pdfTickets.length) *
                          100,
                      )}
                      %
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <FiInfo className="text-indigo-500" /> About Event
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {event.description || "No description provided for this event."}
              </p>
            </div>

            {/* Pricing Table */}
            {event.seatingCategories && event.seatingCategories.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  Seating & Pricing
                </h3>
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                          Capacity
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {event.seatingCategories.map((cat, idx) => (
                        <tr
                          key={idx}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {cat.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-indigo-600">
                            ₹{cat.price}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {cat.tickets || cat.ticketsAvailable} Seats
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 flex justify-end gap-3 border-t border-gray-200 shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
          >
            Close
          </button>
          {event.ticketType === "pdf" &&
            (event.masterPdfUrl || event.ticketPdf) && (
              <a
                href={event.masterPdfUrl || event.ticketPdf}
                download
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
              >
                <FiDownload /> Download Master PDF
              </a>
            )}
        </div>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    eventId: null,
  });

  // --- PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get("/api/events/all-events");
      if (res.data.success) {
        setEvents(res.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch events:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // --- DELETE HANDLER WITH CONFIRMATION MODAL ---
  const handleDeleteClick = (id, e) => {
    e.stopPropagation();
    setConfirmModal({ isOpen: true, eventId: id });
  };

  const handleConfirmDelete = async () => {
    try {
      const res = await axios.delete(
        `/api/events/delete/${confirmModal.eventId}`,
      );
      if (res.data.success) {
        setEvents(events.filter((event) => event._id !== confirmModal.eventId));
      }
    } catch (error) {
      console.error("Failed to delete event", error);
      alert("Failed to delete event. Please try again.");
    }
  };

  // --- EDIT HANDLER ---
  const handleEdit = (id, e) => {
    e.stopPropagation();
    navigate(`/admin/events/edit/${id}`);
  };

  // --- PAGINATION LOGIC ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentEvents = events.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(events.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-[#f6f7fb]">
      {/* CONFIRMATION MODAL */}
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false, eventId: null })}
        onConfirm={handleConfirmDelete}
        title="Delete Event"
        message="Are you sure you want to delete this event? This action cannot be undone."
      />

      {/* TOPBAR */}
      <div className="fixed top-0 left-0 w-full z-20">
        <Topbar />
      </div>

      {/* SIDEBAR */}
      <div className="hidden lg:block fixed top-[90px] left-0 w-[240px] h-[calc(100vh-90px)] z-15">
        <AdminSidebar />
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="pt-[110px] px-4 pb-10 lg:ml-[240px] lg:pr-10 lg:pl-12 transition-all duration-300">
        {/* RENDER MODAL IF EVENT SELECTED */}
        {selectedEvent && (
          <EventDetailsModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}

        {/* HEADER ROW */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-7">
          <div className="w-[42px] h-[42px] rounded-xl bg-gradient-to-br from-[#7a5cff] to-[#ff77c9] flex items-center justify-center shadow-md">
            <SlCalender className="text-[22px] text-white" />
          </div>
          <h2 className="text-[28px] font-bold text-[#222]">Events</h2>
          <span className="text-sm font-medium text-[#555] sm:ml-auto">
            Management Panel
          </span>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
          {/* Stat Card 1 */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#5ecbff] to-[#c289ff] flex items-center justify-center shadow-sm">
              <SlNotebook className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Listed events</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">
                {events.length} Events
              </h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#16a382] font-medium">
              <FiTrendingUp className="text-lg" /> Live from database
            </p>
          </div>

          {/* Stat Card 2 */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#72d9ff] to-[#b991ff] flex items-center justify-center shadow-sm">
              <SlClock className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Upcoming</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">
                {events.filter((e) => new Date(e.date) > new Date()).length}{" "}
                Events
              </h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#00b7e9] font-medium">
              <LuClock3 className="text-lg" /> Scheduled
            </p>
          </div>

          {/* Stat Card 3 */}
          <div className="bg-white rounded-[18px] p-5 border border-[#e9e9e9] shadow-sm h-[150px] relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="absolute top-3 right-3 w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-[#6dffa1] to-[#c08dff] flex items-center justify-center shadow-sm">
              <SlUserFollow className="text-xl text-white" />
            </div>
            <div>
              <p className="text-[13px] text-[#666]">Total Capacity</p>
              <h3 className="text-2xl font-bold text-[#222] mt-1">
                {events.reduce(
                  (total, ev) =>
                    total +
                    (ev.seatingCategories?.reduce(
                      (t, c) => t + c.ticketsAvailable,
                      0,
                    ) || 0),
                  0,
                )}
              </h3>
            </div>
            <p className="text-[13px] flex items-center gap-1.5 text-[#16a382] font-medium">
              <FiTrendingUp className="text-lg" /> Seats Available
            </p>
          </div>
        </div>

        {/* RECENT EVENTS SECTION */}
        <h3 className="text-xl font-semibold mb-5 text-[#222]">All Events</h3>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* ADD EVENT CARD */}
          <div
            onClick={() => navigate("/admin/events/add")}
            className="w-full h-auto min-h-[320px] bg-white rounded-[25px] border border-[#eaeaea] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-center items-center text-center p-6"
          >
            <p className="text-[55px] font-light text-[#2b8cff] m-0 leading-none">
              +
            </p>
            <p className="mt-3 text-[26px] font-semibold text-[#2b8cff]">
              Add new event
            </p>
            <p className="mt-3 w-[80%] text-base text-[#0aab87] leading-relaxed">
              Create a new event and enter complete details to get started
            </p>
          </div>

          {/* CONDITIONAL RENDERING */}
          {isLoading ? (
            <>
              <AdminEventSkeleton />
              <AdminEventSkeleton />
              <AdminEventSkeleton />
            </>
          ) : (
            currentEvents.map((ev) => (
              <div
                key={ev._id}
                className="w-full flex flex-col sm:flex-row bg-white rounded-[22px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 min-h-[320px]"
              >
                {/* LEFT SIDE (Image) */}
                <div className="w-full sm:w-[40%] h-[200px] sm:h-auto relative shrink-0">
                  <span className="absolute top-3 left-3 bg-[#ff7b00] px-3.5 py-1.5 text-xs font-bold rounded-lg text-white z-10 shadow-sm">
                    LIVE
                  </span>
                  <img
                    src={ev.mediaFiles?.[0] || "/assets/picture.jpg"}
                    className="w-full h-full object-cover"
                    alt={ev.eventName}
                  />
                  <div className="hidden sm:flex absolute bottom-0 left-0 w-full p-4 bg-gradient-to-br from-[#384f9f] to-[#b13bff] items-center justify-between text-white">
                    <button
                      onClick={() => setSelectedEvent(ev)}
                      className="w-full py-2 px-6 rounded-xl text-sm font-semibold bg-gradient-to-br from-[#49b3ff] to-[#c45bff] text-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* RIGHT SIDE (Content) */}
                <div className="w-full sm:w-[60%] p-6 flex flex-col justify-center">
                  <h3 className="text-[21px] font-bold text-[#111] mb-1.5 leading-tight">
                    {ev.eventName}
                  </h3>
                  <p className="text-[#00a37a] text-sm mb-3 font-medium">
                    {new Date(ev.date).toLocaleDateString()}
                  </p>

                  {/* BADGES SECTION */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {ev.isPopular && (
                      <span className="bg-yellow-100 text-yellow-800 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <FiTrendingUp className="text-sm" /> Popular
                      </span>
                    )}
                    {ev.requiresHotel && (
                      <span className="bg-pink-100 text-pink-800 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        <FiHome className="text-sm" /> Hotel Required
                      </span>
                    )}
                    {ev.ticketType === "pdf" && ev.pdfTickets && (
                      <span className="bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                        📋 {ev.pdfTickets.length} Pages
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[#00a37a]">
                      <FiMapPin className="text-[#555] text-base shrink-0" />
                      <span className="truncate">{ev.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#00a37a]">
                      <FiClock className="text-[#555] text-base shrink-0" />
                      <span>{ev.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#00a37a]">
                      <FaTicketAlt className="text-[#555] text-base shrink-0" />
                      <span>From ₹{ev.seatingCategories?.[0]?.price || 0}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#00a37a]">
                      <FiTrendingUp className="text-[#555] text-base shrink-0" />
                      <span>
                        {ev.ticketType === "pdf"
                          ? `${ev.pdfTickets?.filter((t) => t.status === "available").length || 0} Available`
                          : `${ev.seatingCategories?.reduce((total, seat) => total + seat.ticketsAvailable, 0) || 0} Tickets Available`}
                      </span>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex items-center gap-6 mt-2 pt-4 border-t border-gray-100">
                    <button
                      onClick={(e) => handleEdit(ev._id, e)}
                      className="flex items-center gap-2 text-[#5d4bff] font-semibold text-sm hover:underline transition-colors"
                    >
                      <FiEdit /> Edit
                    </button>
                    <button
                      onClick={(e) => handleDeleteClick(ev._id, e)}
                      className="flex items-center gap-2 text-[#ff4b4b] font-semibold text-sm hover:underline transition-colors"
                    >
                      <FiTrash2 /> Delete
                    </button>
                    <button className="flex items-center gap-2 text-[#00c67a] font-semibold text-sm hover:underline transition-colors">
                      <FiBarChart2 /> Track
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedEvent(ev)}
                    className="sm:hidden mt-5 w-full py-2.5 rounded-[18px] text-sm font-semibold bg-gradient-to-br from-[#49b3ff] to-[#c45bff] text-white shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PAGINATION COMPONENT */}
        {!isLoading && events.length > 0 && (
          <div className="mt-4 pb-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminEvents;

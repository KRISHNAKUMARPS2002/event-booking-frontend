// src/Components/OrderDetails/OrderDetails.jsx
import React, { useState } from "react";
import { TbFileInvoice } from "react-icons/tb";
import { IoStarOutline, IoStar, IoArrowBack } from "react-icons/io5";
import { PiBankLight } from "react-icons/pi";
import { MdLocationOn, MdAccessTime, MdCalendarToday } from "react-icons/md";

// --- MOCK DATA ---
const orderItems = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    title: "Coldplay Live Concert",
    price: "$49 x 2",
    seat: "Normal",
    date: "September 14",
    location: "Riyadh Arena",
    time: "07:00pm - 11:00pm",
    type: "ticket",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
    title: "Grand Riyadh Hotel",
    price: "$120",
    seat: "Deluxe King Room with Breakfast",
    date: "Sep 10 – Sep 12",
    location: "Luxury Suite",
    time: "",
    type: "hotel",
  },
];

const priceDetails = [
  { label: "Tickets", value: "$45.00" },
  { label: "Hotel", value: "$45.00" },
  { label: "Subtotal", value: "$45.00" },
  { label: "Offer", value: "$45.00", color: "text-green-600" },
  { label: "Tax", value: "$45.00" },
  { label: "Discount", value: "-$10.00", color: "text-green-600" },
];

const OrderDetails = () => {
  const [ratings, setRatings] = useState({});

  const handleRate = (itemId, star) => {
    setRatings((prev) => ({ ...prev, [itemId]: star }));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-0 sm:py-12 px-0 sm:px-6 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* --- LEFT COLUMN --- */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header Section */}
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* --- BACK NAVIGATOR --- */}
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors font-medium text-sm cursor-pointer"
            >
              <IoArrowBack className="text-lg" />
              Back to My Orders
            </button>

            {/* --- ORDER NUMBER --- */}
            <h2 className="text-gray-500 text-sm font-medium">
              Order No:{" "}
              <span className="text-gray-900 font-bold ml-1">26763462728</span>
            </h2>
          </div>

          {/* Items List */}
          <div className="divide-y divide-gray-100">
            {orderItems.map((item) => (
              <div
                key={item.id}
                className="p-6 flex flex-col sm:flex-row gap-6"
              >
                {/* Image */}
                <div className="w-full sm:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-gray-900 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-gray-900 font-bold text-lg hidden sm:block">
                      {item.price}
                    </p>
                  </div>

                  {/* Mobile Price View */}
                  <p className="text-gray-900 font-bold text-lg sm:hidden">
                    {item.price}
                  </p>

                  <div className="text-sm text-gray-500 space-y-1">
                    {item.type === "ticket" && (
                      <p>
                        Seat type:{" "}
                        <span className="text-gray-700 font-medium">
                          {item.seat}
                        </span>
                      </p>
                    )}
                    {item.type === "hotel" && (
                      <>
                        <p className="font-medium text-gray-700">{item.seat}</p>
                        <p>{item.location}</p>
                      </>
                    )}

                    <p className="text-gray-700 font-medium pt-1 flex items-center gap-2">
                      <MdCalendarToday className="text-gray-400" />
                      {item.date}
                    </p>

                    {item.type === "ticket" && (
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mt-1">
                        <div className="flex items-center gap-1">
                          <MdLocationOn className="text-base" /> {item.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <MdAccessTime className="text-base" /> {item.time}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Star Rating Section */}
                <div className="w-full sm:w-auto pt-4 sm:pt-0 sm:border-l sm:border-gray-100 sm:pl-6 flex flex-col justify-center items-end min-w-[140px]">
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs font-medium text-gray-400">
                      {ratings[item.id]
                        ? "Thanks for rating!"
                        : "Rate this item"}
                    </span>

                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRate(item.id, star)}
                          className="text-2xl transition-all hover:scale-125 focus:outline-none active:scale-95 cursor-pointers"
                          title={`Rate ${star} stars`}
                        >
                          {ratings[item.id] >= star ? (
                            <IoStar className="text-yellow-400 drop-shadow-sm" />
                          ) : (
                            <IoStarOutline className="text-gray-300 hover:text-yellow-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- RIGHT COLUMN: Price Details --- */}
        <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8 space-y-6 sticky top-24 border border-gray-100">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="text-lg font-bold text-gray-900">Price Details</h3>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Breakdown of your order #26763462728
            </p>
          </div>

          <div className="space-y-4">
            {priceDetails.map((p, i) => (
              <div
                key={i}
                className={`flex justify-between text-sm font-medium ${
                  p.color ? p.color : "text-gray-500"
                }`}
              >
                <span>{p.label}</span>
                <span className={p.color ? "font-bold" : "text-gray-900"}>
                  {p.value}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-base font-bold text-gray-900">
              Total Amount
            </span>
            <span className="text-2xl font-bold text-gray-900">$40.00</span>
          </div>

          {/* Payment Method */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex justify-between items-center text-sm text-gray-500">
            <span>Paid by</span>
            <div className="flex items-center gap-2 font-medium text-gray-700">
              <PiBankLight className="text-lg" />
              Net Banking
            </div>
          </div>

          {/* Download Invoice Button */}
          <button className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3.5 rounded-lg font-semibold text-sm transition-colors active:scale-[0.98] cursor-pointer">
            <TbFileInvoice className="text-lg" />
            Download invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;

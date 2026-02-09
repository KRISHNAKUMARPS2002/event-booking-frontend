// src/Components/PaymentOptions/PaymentOptions.jsx
import React, { useState } from "react";
import { BsCreditCard2Back, BsBank } from "react-icons/bs";
import { MdOutlinePayments } from "react-icons/md";
import { IoAdd, IoClose } from "react-icons/io5";

// --- PAYMENT METHODS DATA ---
const paymentMethods = [
  {
    id: "card",
    name: "Credit/Debit Card",
    icon: <BsCreditCard2Back className="text-2xl text-purple-500" />,
  },
  {
    id: "netbanking",
    name: "Net Banking",
    icon: <BsBank className="text-2xl text-blue-500" />,
  },
  {
    id: "upi",
    name: "UPI",
    icon: <MdOutlinePayments className="text-2xl text-green-500" />,
  },
];

// ---  MODAL WRAPPER ---
const ModalWrapper = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-8">{children}</div>
      </div>
    </div>
  );
};

// --- 1. CARD FORM ---
const AddCardForm = () => (
  <div className="space-y-4">
    <div>
      <label className="block text-gray-500 text-xs mb-1">Card Name</label>
      <input
        type="text"
        placeholder="Name of the Card (eg. Credit Card)"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
      />
    </div>

    <div>
      <label className="block text-gray-500 text-xs mb-1">*Card Number</label>
      <input
        type="text"
        placeholder="Card Number"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
      />
    </div>

    <div>
      <label className="block text-gray-500 text-xs mb-1">
        *Expiry Date (MMYY)
      </label>
      <input
        type="text"
        placeholder="Expiry (MMYY)"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
      />
    </div>

    <div>
      <label className="block text-gray-500 text-xs mb-1">
        *Name on the Card
      </label>
      <input
        type="text"
        placeholder="Name on the card"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
      />
    </div>

    <button className="w-full bg-[#A0A0A0] text-white font-semibold py-3.5 rounded-lg mt-4 hover:bg-gray-500 transition-colors cursor-pointer">
      Verify & Continue
    </button>
  </div>
);

// --- 2. BANK SELECTION ---
const AddBankForm = () => {
  const banks = ["HDFC Bank", "State Bank of India", "ICICI Bank", "Axis Bank"];

  return (
    <div>
      <input
        type="text"
        placeholder="Search Bank Name"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 mb-6"
      />

      <h4 className="text-gray-400 text-xs font-bold uppercase mb-4">
        Popular Banks
      </h4>

      <div className="space-y-4 max-h-[300px] overflow-y-auto">
        {banks.map((bank, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border-b border-gray-100 last:border-0"
          >
            <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
            <span className="text-sm font-semibold text-gray-800">{bank}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 3. UPI FORM ---
const AddUPIForm = () => (
  <div className="flex flex-col items-center text-center">
    {/* UPI Image */}
    <div className="mb-6 w-32 h-16 bg-gray-100 flex items-center justify-center rounded">
      <span className="text-2xl font-black text-gray-400 italic">UPI &gt;</span>
    </div>

    <div className="w-full text-left">
      <label className="block text-gray-500 text-xs mb-1">Enter UPI</label>
      <input
        type="text"
        placeholder="Example@okhdfcbank"
        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
      />
    </div>

    <button className="w-full bg-[#A0A0A0] text-white font-semibold py-3.5 rounded-lg mt-8 hover:bg-gray-500 transition-colors cursor-pointer">
      Continue
    </button>
  </div>
);

function PaymentOptions() {
  const [activeModal, setActiveModal] = useState(null);

  const renderModalContent = () => {
    switch (activeModal) {
      case "card":
        return <AddCardForm />;
      case "netbanking":
        return <AddBankForm />;
      case "upi":
        return <AddUPIForm />;
      default:
        return null;
    }
  };

  const getModalTitle = () => {
    switch (activeModal) {
      case "card":
        return "Enter your Card details";
      case "netbanking":
        return "Add your preferred Bank";
      case "upi":
        return "Add your valid UPI";
      default:
        return "";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 font-sans">
      <div className="max-w-7xl mx-auto mb-10">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Payment Options</h2>
          <p className="text-gray-500 mt-2">
            Manage your payment methods securely.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>

              <div className="relative z-10 flex flex-col h-full justify-between h-[160px]">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-colors">
                    {method.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-black transition-colors">
                    {method.name}
                  </h3>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveModal(method.id)}
                    className="flex items-center gap-1 text-[#5b6cff] font-semibold text-sm hover:underline hover:gap-2 transition-all cursor-pointer"
                  >
                    <IoAdd className="text-lg" />
                    Add New
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL RENDERING --- */}
      <ModalWrapper
        isOpen={!!activeModal}
        onClose={() => setActiveModal(null)}
        title={getModalTitle()}
      >
        {renderModalContent()}
      </ModalWrapper>
    </div>
  );
}

export default PaymentOptions;

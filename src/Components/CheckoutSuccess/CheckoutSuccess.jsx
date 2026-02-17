// src/Components/CheckoutSuccess/CheckoutSuccess.jsx
import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { FiCheckCircle, FiXCircle, FiLoader } from "react-icons/fi";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const CheckoutSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("Verifying payment...");

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const email = searchParams.get("email");

    if (!sessionId || !email) {
      setStatus("error");
      setMessage("Invalid session details.");
      return;
    }

    const confirmOrder = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/payment/confirm-order`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId, userEmail: email }),
        });

        const data = await res.json();

        if (data.success) {
          setStatus("success");
          setMessage("Booking confirmed! A confirmation email has been sent.");
        } else {
          setStatus("error");
          setMessage(data.message || "Payment verification failed.");
        }
      } catch (error) {
        console.error("Confirmation Error:", error);
        setStatus("error");
        setMessage("Server error during confirmation.");
      }
    };

    confirmOrder();
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        {status === "loading" && (
          <div className="flex flex-col items-center animate-pulse">
            <FiLoader className="text-4xl text-blue-500 animate-spin mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Processing...</h2>
            <p className="text-gray-500 mt-2">
              Please do not close this window.
            </p>
          </div>
        )}

        {status === "success" && (
          <div className="flex flex-col items-center animate-fadeIn">
            <FiCheckCircle className="text-6xl text-green-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">
              Payment Successful!
            </h2>
            <p className="text-gray-600 mt-2">{message}</p>
            <button
              onClick={() => navigate("/myorder")}
              className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition shadow-lg w-full"
            >
              View My Bookings
            </button>
          </div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center">
            <FiXCircle className="text-6xl text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">
              Something went wrong
            </h2>
            <p className="text-red-500 mt-2">{message}</p>
            <button
              onClick={() => navigate("/")}
              className="mt-6 px-6 py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-900 transition w-full"
            >
              Go to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutSuccess;

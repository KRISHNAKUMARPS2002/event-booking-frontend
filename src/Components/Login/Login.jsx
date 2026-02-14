// src/Components/Login/Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { HiOutlineTicket } from "react-icons/hi";
import { FiLoader } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // Get the login function from context
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleLogin = async (credentialResponse) => {
    setLoading(true);
    setError("");
    try {
      // 1. Send Google Token to Backend
      const res = await axios.post(`${API_BASE_URL}/api/auth/google-login`, {
        token: credentialResponse.credential,
      });

      if (res.data.success) {
        // 2. Call the login function from AuthContext
        login(res.data.user, res.data.token);

        // 3. Redirect to home
        navigate("/");
      }
    } catch (error) {
      console.error("Google login error:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Google login failed. Please try again.";
      setError(errorMessage);
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleFailure = () => {
    const errorMessage = "Google Sign In was unsuccessful. Please try again.";
    setError(errorMessage);
    alert(errorMessage);
    setLoading(false);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 bg-[#f8f9fc] overflow-hidden font-sans">
      {/* --- Background Blobs --- */}
      <div className="absolute top-[-50px] left-[-50px] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-50px] right-[-50px] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>

      {/* --- Main Card --- */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 backdrop-blur-sm z-10 overflow-hidden">
        {/* Decorative Top Gradient */}
        <div className="h-3 w-full bg-gradient-to-r from-[#5b6cff] to-[#ff5c97]"></div>

        <div className="p-8 md:p-12 flex flex-col items-center text-center">
          {/* Logo Container */}
          <div className="mb-8 p-3 bg-white rounded-2xl shadow-sm border border-gray-100">
            <img
              src="/assets/logo4.jpg"
              alt="EventHub"
              className="h-10 w-auto object-contain"
            />
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">
            Welcome Back
          </h2>

          <p className="text-gray-500 text-sm mb-8 leading-relaxed max-w-[280px]">
            Your gateway to unforgettable concerts, events, and experiences.
          </p>

          {/* Error Message Display */}
          {error && (
            <div className="w-full mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Divider */}
          <div className="flex items-center gap-4 w-full mb-8 opacity-60">
            <div className="h-[1px] bg-gray-200 flex-1"></div>
            <div className="text-gray-400 bg-gray-50 p-2 rounded-full">
              <HiOutlineTicket size={18} />
            </div>
            <div className="h-[1px] bg-gray-200 flex-1"></div>
          </div>

          {/* Google Button Wrapper */}
          <div className="w-full flex justify-center mb-6 min-h-[50px]">
            {loading ? (
              <div className="flex items-center gap-2 text-[#5b6cff] font-medium">
                <FiLoader className="animate-spin text-xl" />
                Signing you in...
              </div>
            ) : (
              <div className="transform transition-transform hover:scale-[1.02] active:scale-95">
                <GoogleLogin
                  onSuccess={handleGoogleLogin}
                  onError={handleGoogleFailure}
                  theme="filled_blue"
                  shape="pill"
                  size="large"
                  width="280"
                  text="continue_with"
                  useOneTap
                />
              </div>
            )}
          </div>

          {/* Footer Links */}
          <p className="text-xs text-gray-400 mt-6 max-w-xs mx-auto">
            By continuing, you agree to our{" "}
            <a href="#" className="text-[#5b6cff] hover:underline font-medium">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#5b6cff] hover:underline font-medium">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

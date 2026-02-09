// src/Components/Login/Login.jsx

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { HiOutlineTicket } from "react-icons/hi";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const Login = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/api/auth/google-login`, {
        token: credentialResponse.credential,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/");
    } catch (error) {
      console.error("Google login error:", error);
      alert("Google login failed. Please try again.");
    }
  };

  const handleGoogleFailure = () => {
    alert("Google Sign In was unsuccessful. Please try again.");
  };

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center p-4 overflow-hidden">
      {/* --- Background Decorations --- */}
      {/* Gradient Blob 1 */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#4aa5f4] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      {/* Gradient Blob 2 */}
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#c863f6] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* --- Main Card --- */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-10">
        {/* Decorative Top Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-[#4aa5f4] to-[#c863f6]"></div>

        <div className="p-8 md:p-10 flex flex-col items-center text-center">
          {/* Logo Section */}
          <div className="mb-6 bg-gray-50 p-4 rounded-2xl shadow-inner">
            <img
              src="/assets/logo4.jpg"
              alt="Just4 Entertainment"
              className="h-12 w-auto object-contain mix-blend-multiply"
            />
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed max-w-xs">
            Discover the best concerts, events, and experiences. Sign in to
            manage your tickets and bookings.
          </p>

          {/* Visual Divider / Icon */}
          <div className="flex items-center gap-4 w-full mb-8">
            <div className="h-[1px] bg-gray-200 flex-1"></div>
            <div className="text-gray-300">
              <HiOutlineTicket size={20} />
            </div>
            <div className="h-[1px] bg-gray-200 flex-1"></div>
          </div>

          {/* Google Button Container */}
          <div className="w-full flex justify-center mb-6">
            <div className="transform transition-transform hover:scale-[1.02] active:scale-95">
              <GoogleLogin
                onSuccess={handleGoogleLogin}
                onError={handleGoogleFailure}
                theme="filled_blue"
                shape="pill"
                size="large"
                width="300"
                text="continue_with"
              />
            </div>
          </div>

          {/* Terms Footer */}
          <p className="text-xs text-gray-400 mt-4">
            By continuing, you agree to our{" "}
            <a
              href="/terms"
              className="underline hover:text-[#5b6cff] transition-colors"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="/privacy"
              className="underline hover:text-[#5b6cff] transition-colors"
            >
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

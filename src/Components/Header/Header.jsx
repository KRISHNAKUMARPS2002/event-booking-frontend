// src/Components/Header/Header.jsx
import React, { useState, useEffect } from "react";
import { BsCart2 } from "react-icons/bs";
import {
  IoPersonOutline,
  IoSearchOutline,
  IoMenu,
  IoClose,
  IoChevronForward,
  IoPencil,
} from "react-icons/io5";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import EditProfileModal from "./EditProfileModal";

function Header({ popularRef, categoryRef, footerRef }) {
  const [openProfile, setOpenProfile] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname !== "/") return;

      const scrollPosition = window.scrollY + 150;

      const homePos = 0;
      const eventPos = popularRef?.current?.offsetTop || Infinity;
      const catPos = categoryRef?.current?.offsetTop || Infinity;
      const contactPos = footerRef?.current?.offsetTop || Infinity;

      if (scrollPosition >= contactPos) {
        setActiveTab("Contact");
      } else if (scrollPosition >= catPos) {
        setActiveTab("Category");
      } else if (scrollPosition >= eventPos) {
        setActiveTab("Event");
      } else {
        setActiveTab("Home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname, popularRef, categoryRef, footerRef]);

  const scrollToSection = (ref) => {
    ref?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavigation = (tabName, ref) => {
    setActiveTab(tabName);
    setIsMobileMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        if (ref) scrollToSection(ref);
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }, 300);
    } else {
      if (ref) scrollToSection(ref);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLogout = () => {
    logout();
    setOpenProfile(false);
    navigate("/");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm font-sans">
        <div className="px-4 md:px-0 max-w-7xl mx-auto flex items-center justify-between h-20">
          {/* 1. LOGO */}
          <div
            className="cursor-pointer flex-shrink-0 flex items-center"
            onClick={() => handleNavigation("Home", null)}
          >
            <img
              src="/assets/logo4.jpg"
              alt="EventHub logo"
              className="w-40 md:w-56 h-auto max-h-16 object-contain"
            />
          </div>

          {/* 2. DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-8 text-[1rem] font-medium">
            <NavButton
              isActive={activeTab === "Home"}
              onClick={() => handleNavigation("Home", null)}
            >
              Home
            </NavButton>

            <NavButton
              isActive={activeTab === "Event"}
              onClick={() => handleNavigation("Event", popularRef)}
            >
              Event
            </NavButton>

            <NavButton
              isActive={activeTab === "Category"}
              onClick={() => handleNavigation("Category", categoryRef)}
            >
              Category
            </NavButton>

            <NavButton
              isActive={activeTab === "Contact"}
              onClick={() => handleNavigation("Contact", footerRef)}
            >
              Contact
            </NavButton>
          </nav>

          {/* 3. RIGHT ACTIONS - CONDITIONAL RENDERING BASED ON LOGIN STATUS */}
          <div className="hidden md:flex items-center gap-5">
            {user ? (
              /* SHOW IF LOGGED IN */
              <div className="flex items-center gap-2">
                <IconButton onClick={() => navigate("/cart")}>
                  <BsCart2 size={24} strokeWidth={0.5} />
                </IconButton>

                <IconButton onClick={() => setOpenProfile(true)}>
                  {user.profilePicture ? (
                    <img
                      src={user.profilePicture}
                      alt="profile"
                      className="w-8 h-8 rounded-full object-cover border border-gray-200"
                    />
                  ) : (
                    <IoPersonOutline size={24} strokeWidth={2} />
                  )}
                </IconButton>
              </div>
            ) : (
              /* SHOW IF LOGGED OUT */
              <button
                className="bg-linear-to-r from-[#5b6cff] to-[#c863f6] text-white px-8 py-2 rounded-md text-[18px] font-semibold hover:opacity-90 transition shadow-md whitespace-nowrap tracking-wide cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            )}
          </div>

          {/* 4. HAMBURGER */}
          <div className="md:hidden flex items-center">
            <button
              className="p-2 text-black focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <IoClose size={32} /> : <IoMenu size={32} />}
            </button>
          </div>
        </div>

        {/* 5. MOBILE MENU DROPDOWN */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-lg border-t border-gray-100 py-6 px-6 flex flex-col gap-6 z-40 animate-slideIn">
            <div className="flex flex-col gap-5 text-lg font-medium text-gray-800">
              <MobileNavButton
                isActive={activeTab === "Home"}
                onClick={() => handleNavigation("Home", null)}
              >
                Home
              </MobileNavButton>

              <MobileNavButton
                isActive={activeTab === "Event"}
                onClick={() => handleNavigation("Event", popularRef)}
              >
                Event
              </MobileNavButton>

              <MobileNavButton
                isActive={activeTab === "Category"}
                onClick={() => handleNavigation("Category", categoryRef)}
              >
                Category
              </MobileNavButton>

              <MobileNavButton
                isActive={activeTab === "Contact"}
                onClick={() => handleNavigation("Contact", footerRef)}
              >
                Contact
              </MobileNavButton>
            </div>

            <div className="h-[1px] bg-gray-100 w-full"></div>

            {user ? (
              /* MOBILE MENU - LOGGED IN */
              <>
                <div className="flex items-center justify-around py-2">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/cart");
                    }}
                    className="flex flex-col items-center gap-1 text-gray-700 hover:text-[#5b6cff]"
                  >
                    <BsCart2 size={26} />
                    <span className="text-xs">Cart</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setOpenProfile(true);
                    }}
                    className="flex flex-col items-center gap-1 text-gray-700 hover:text-[#5b6cff]"
                  >
                    {user.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt="profile"
                        className="w-6 h-6 rounded-full object-cover border border-gray-200"
                      />
                    ) : (
                      <IoPersonOutline size={26} />
                    )}
                    <span className="text-xs">Profile</span>
                  </button>
                </div>

                <button
                  className="w-full py-3 border border-[#FF4D4D] text-[#FF4D4D] rounded-xl text-lg font-medium hover:bg-red-50 transition-colors cursor-pointer"
                  onClick={handleLogout}
                >
                  Sign out
                </button>
              </>
            ) : (
              /* MOBILE MENU - LOGGED OUT */
              <button
                className="w-full bg-linear-to-r from-[#5b6cff] to-[#c863f6] text-white py-3 rounded-md text-lg font-semibold hover:opacity-90 transition shadow-md"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate("/login");
                }}
              >
                Login
              </button>
            )}
          </div>
        )}
      </header>

      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
      />

      {/* --- PROFILE SIDEBAR OVERLAY --- */}
      {openProfile && user && (
        <div
          className="fixed top-20 right-0 bottom-0 left-0 bg-black/40 z-40 transition-opacity"
          onClick={() => setOpenProfile(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-[340px] bg-white shadow-2xl flex flex-col animate-slideIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 1. Header Section */}
            <div className="px-6 pt-6 pb-6 flex items-center gap-4">
              {/* Profile Picture with Edit Icon */}
              <div className="relative flex-shrink-0">
                <img
                  src={user.profilePicture || "/assets/profile.avif"}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm cursor-pointer"
                  alt="profile"
                  onClick={() => {
                    setOpenProfile(false);
                    navigate("/profile");
                  }}
                />
                {/* Edit Icon Overlay */}
                <div
                  className="absolute bottom-0 right-0 bg-[#8B5CF6] p-1.5 rounded-full border-2 border-white cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => {
                    setOpenProfile(false);
                    setShowEditModal(true);
                  }}
                >
                  <IoPencil className="text-white text-[10px]" />
                </div>
              </div>

              {/* Name and Email - Center */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-black">
                  Hey! {user.name}
                </h2>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>

              {/* Close Button - Right */}
              <button
                onClick={() => setOpenProfile(false)}
                className="p-2 bg-gray-100 rounded-full text-gray-500 hover:text-red-500 transition-colors flex-shrink-0 cursor-pointer"
              >
                <IoClose size={28} />
              </button>
            </div>

            {/* 2. Menu Items List */}
            <div className="flex flex-col border-t border-gray-100 h-full overflow-y-auto">
              {/* Notifications (Special Case with Toggle) */}
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between cursor-pointer hover:bg-gray-50">
                <span className="text-[15px] font-medium text-black">
                  Notifications
                </span>
                {/* Custom Toggle Switch */}
                <div className="w-11 h-6 bg-[#5b6cff] rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>

              {/* Standard Links */}
              <ProfileMenuItem
                label="Wishlist"
                onClick={() => {
                  setOpenProfile(false);
                  navigate("/wishlist");
                }}
              />
              <ProfileMenuItem
                label="Upcoming Events"
                onClick={() => {
                  setOpenProfile(false);
                  navigate("/upcoming-events");
                }}
              />
              <ProfileMenuItem
                label="Your Orders"
                onClick={() => {
                  setOpenProfile(false);
                  navigate("/myorder");
                }}
              />
              <ProfileMenuItem
                label="Payment Methods"
                onClick={() => {
                  setOpenProfile(false);
                  navigate("/payment-options");
                }}
              />
              <ProfileMenuItem label="Account & Settings" onClick={() => {}} />
              <ProfileMenuItem label="Help & Support" onClick={() => {}} />
            </div>

            {/* 3. Sign Out Button */}
            <div className="mt-auto p-6 pb-10">
              <button
                className="w-full py-3 border border-[#FF4D4D] text-[#FF4D4D] rounded-xl text-lg font-medium hover:bg-red-50 transition-colors cursor-pointer"
                onClick={handleLogout}
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// --- HELPER COMPONENTS ---

const IconButton = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="w-12 h-12 flex items-center justify-center text-black hover:text-[#5b6cff] transition-colors rounded-full hover:bg-gray-50 cursor-pointer"
  >
    {children}
  </button>
);

const NavButton = ({ children, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative pb-1 transition-all duration-300 cursor-pointer
        ${
          isActive
            ? "font-bold text-transparent bg-clip-text bg-linear-to-r from-[#5b6cff] to-[#c863f6]"
            : "text-black hover:text-[#5b6cff] font-medium"
        }
        after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] 
        after:bg-linear-to-r after:from-[#5b6cff] after:to-[#c863f6] after:transition-all after:duration-300
        ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}
      `}
    >
      {children}
    </button>
  );
};

const MobileNavButton = ({ children, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
          text-left transition-all duration-300
          ${
            isActive
              ? "font-bold text-transparent bg-clip-text bg-linear-to-r from-[#5b6cff] to-[#c863f6]"
              : "text-black hover:text-[#5b6cff] font-medium"
          }
        `}
    >
      {children}
    </button>
  );
};

const ProfileMenuItem = ({ label, onClick }) => (
  <div
    onClick={onClick}
    className="px-6 py-4 border-b border-gray-100 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
  >
    <span className="text-[15px] font-medium text-black">{label}</span>
    <IoChevronForward className="text-gray-300 text-xl" />
  </div>
);

const SidebarItem = ({ children, onClick }) => (
  <div
    onClick={onClick}
    className="py-3 border-b border-gray-100 text-gray-700 cursor-pointer hover:bg-gray-50 hover:pl-2 transition-all"
  >
    {children}
  </div>
);

export default Header;

// src/Components/Footer/Footer.jsx
import React, { forwardRef } from "react";
import { FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiPhone,
} from "react-icons/hi";

const Footer = forwardRef((props, ref) => {
  return (
    <footer
      ref={ref}
      className="bg-gradient-to-r from-[#4aa5f4] to-[#c863f6] text-white pt-16 pb-8 font-sans"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-0">
        {/* MAIN CONTAINER: Flex row on desktop to create Left/Right split */}
        <div className="flex flex-col lg:flex-row justify-between gap-5 lg:gap-80 mb-12">
          {/* --- LEFT SECTION: Logo & Description --- */}
          <div className="lg:w-1/3 mb-10 lg:mb-0">
            <div className="bg-white p-3 rounded-xl w-fit mb-6 shadow-md">
              <img
                src="/assets/logo4.jpg"
                alt="Just 4 Entertainment"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              Just4 Entertainment is your one-stop online platform for
              discovering and booking tickets to events and concerts. From live
              performances to blockbuster screenings, we make ticket booking
              fast, secure, and hassle-free.
            </p>
          </div>

          {/* --- RIGHT SECTION: Links, Contact & Socials --- */}
          <div className="lg:w-2/3 flex flex-col">
            {/* Links Row - Reduced gap and better distribution */}
            <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b border-white/50 w-fit">
                  Quick links
                </h4>
                <ul className="flex flex-col gap-2 text-white/90 text-sm font-medium">
                  <li>
                    <a
                      href="/"
                      className="hover:text-white hover:underline transition-all"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="/allevents"
                      className="hover:text-white hover:underline transition-all"
                    >
                      Event
                    </a>
                  </li>
                  <li>
                    <a
                      href="/categories"
                      className="hover:text-white hover:underline transition-all"
                    >
                      Category
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      className="hover:text-white hover:underline transition-all"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b border-white/50 w-fit">
                  Support
                </h4>
                <ul className="flex flex-col gap-2 text-white/90 text-sm font-medium">
                  <li>
                    <a
                      href="/privacy"
                      className="hover:text-white hover:underline transition-all"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/terms"
                      className="hover:text-white hover:underline transition-all"
                    >
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      className="hover:text-white hover:underline transition-all"
                    >
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/faq"
                      className="hover:text-white hover:underline transition-all"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="mt-4 md:mt-0">
                <h4 className="text-lg font-bold mb-4 pb-2 border-b border-white/50 w-fit">
                  Contact
                </h4>
                <div className="flex flex-col gap-3 text-white/90 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <HiPhone className="text-lg shrink-0" />
                    <span>+971-1234567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HiOutlineMail className="text-lg shrink-0" />
                    <span>asdfgh@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HiOutlineLocationMarker className="text-xl shrink-0" />
                    <span>NN Complex, A-74, Dubai</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Row */}
            <div className="flex flex-col items-start lg:items-end mt-4">
              <h4 className="text-sm font-bold mb-3 opacity-90">
                Follow us on Social Media
              </h4>
              <div className="flex gap-3">
                <SocialIcon href="#">
                  <FaInstagram size={18} />
                </SocialIcon>
                <SocialIcon href="#">
                  <FaLinkedin size={18} />
                </SocialIcon>
                <SocialIcon href="#">
                  <FaEnvelope size={18} />
                </SocialIcon>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white/70 text-xs tracking-wide">
            © 2025 Just4 Entertainment. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
});

// Helper for Social Icons
const SocialIcon = ({ href, children }) => (
  <a
    href={href}
    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/30 text-white hover:bg-[#5b6cff] hover:text-[#5b6cff] hover:-translate-y-1 transition-all shadow-sm"
  >
    {children}
  </a>
);

export default Footer;

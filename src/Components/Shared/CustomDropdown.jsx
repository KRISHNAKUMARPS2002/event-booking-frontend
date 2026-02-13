// src/Components/Shared/CustomDropdown.jsx
import React, { useState, useRef, useEffect } from "react";
import { FiChevronDown, FiCheck } from "react-icons/fi";

const CustomDropdown = ({
  options,
  value,
  onChange,
  placeholder = "Select Option",
  icon: Icon,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Trigger Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-[#f8f9fc] border border-transparent rounded-xl pl-12 pr-4 py-3.5 
        text-gray-700 cursor-pointer flex items-center justify-between transition-all duration-200 shadow-sm
        ${isOpen ? "bg-white border-indigo-100 ring-4 ring-indigo-500/10" : "hover:bg-gray-50"}
        `}
      >
        {/* Left Icon */}
        {Icon && <Icon className="absolute left-4 text-lg text-indigo-400" />}

        {/* Selected Text */}
        <span className={`${!value ? "text-gray-400" : "text-gray-700"}`}>
          {value || placeholder}
        </span>

        {/* Arrow Icon */}
        <FiChevronDown
          className={`text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl max-h-60 overflow-y-auto animate-fade-in-down">
          <ul className="py-2">
            {options.map((option, index) => (
              <li
                key={index}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`px-4 py-3 text-sm cursor-pointer flex items-center justify-between hover:bg-indigo-50 hover:text-indigo-600 transition-colors
                ${value === option ? "bg-indigo-50 text-indigo-600 font-medium" : "text-gray-600"}
                `}
              >
                {option}
                {value === option && <FiCheck className="text-indigo-600" />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;

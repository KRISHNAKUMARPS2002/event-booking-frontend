// src/Components/Steps/Steps.jsx
import React from "react";

const steps = [
  {
    id: 1,
    title: "Find your Event",
    description: "Search and explore events that match your interest.",
    icon: "/assets/logo1.jpg",
  },
  {
    id: 2,
    title: "Book Tickets & Hotel",
    description: "Select your seats and hotel rooms all in one place.",
    icon: "/assets/logo2.jpg",
  },
  {
    id: 3,
    title: "Confirm & Enjoy",
    description: "Make secure payments and get your e-tickets instantly.",
    icon: "/assets/logo3.jpg",
  },
];

function Steps() {
  return (
    <section className="py-6 md:py-16 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-0">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Book your Event in 3 easy steps
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-24">
          {steps.map((step) => (
            <div
              key={step.id}
              className="flex flex-col items-center text-center group"
            >
              {/* Illustration Wrap - The Circle Container */}
              <div className="relative mb-8 w-48 h-48 md:w-56 md:h-56 rounded-full bg-white border border-gray-100 shadow-xl shadow-gray-200/50 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <img
                  src={step.icon}
                  alt={step.title}
                  className="w-full h-full object-cover"
                />
                {/* light inner glow */}
                <div className="absolute inset-0 rounded-full shadow-inner pointer-events-none"></div>
              </div>

              {/* Text Content with Gradient Titles */}
              <h3 className="text-xl md:text-2xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                {step.title}
              </h3>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Steps;

// src/Components/Categories/Categories.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    id: 1,
    title: "Music",
    image: "/assets/picture1.jpg",
  },
  {
    id: 2,
    title: "Festivals",
    image: "/assets/picture5.jpg",
  },
  {
    id: 3,
    title: "Sports",
    image: "/assets/picture6.jpg",
  },
  {
    id: 4,
    title: "Arts",
    image: "/assets/picture7.jpg",
  },
];

function Categories() {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Category
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() =>
                navigate("/allevents", { state: { category: cat.title } })
              }
              className="group cursor-pointer flex flex-col items-center"
            >
              {/* Image Card Container */}
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Subtle sheen effect on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
              </div>

              {/* Category Title */}
              <h3 className="mt-4 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {cat.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;

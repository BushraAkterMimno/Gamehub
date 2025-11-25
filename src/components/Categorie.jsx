import React from "react";
import CategorieImg1 from "../assets/categorieimg (1).jpg";
import CategorieImg2 from "../assets/categorieimg (2).jpg";
import CategorieImg3 from "../assets/categorieimg (3).jpeg";
import CategorieImg4 from "../assets/categorieimg (4).jpeg";
import CategorieImg5 from "../assets/categorieimg (5).jpeg";
import CategorieImg6 from "../assets/categorieimg (6).jpeg";
import { NavLink } from "react-router-dom";

const categories = [
  { name: "Strategy", img: CategorieImg1 },
  { name: "Kids", img: CategorieImg2 },
  { name: "Adventure", img: CategorieImg3 },
  { name: "Racing", img: CategorieImg4 },
  { name: "FPS", img: CategorieImg5 },
  { name: "Sport", img: CategorieImg6 },
];

const Categorie = () => {
  return (
    <section className="bg-[#0b0b1a] py-16">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-12">
          Categories
        </h1>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition duration-300">

              {/* Image */}
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/60 transition">
                <h2 className="text-xl font-semibold text-white group-hover:text-yellow-400 transition">
                  {cat.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
            <NavLink
                to="/app"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition">
                View All Games
            </NavLink>
        </div>
      </div>
    </section>
  );
};

export default Categorie;
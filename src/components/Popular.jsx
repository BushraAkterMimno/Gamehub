import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Popular = () => {
  const [popularGames, setPopularGames] = useState([]);

  // Load data from JSON file
  useEffect(() => {
    fetch("/PopularApps.json")
      .then((res) => res.json())
      .then((data) => setPopularGames(data.slice(0, 6))) // only 6 cards
      .catch((error) => console.error("Error loading data:", error));
  }, []);

  return (
    <div className="my-16 px-6 md:px-12 lg:px-20">

      {/* Section Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="tracking-[0.3em] text-xl font-bold text-secondary pb-2">
            POPULAR
          </h3>
          <h1 className="text-4xl font-bold pb-2">Popular Games</h1>
          <p className="text-accent">
            Explore the most popular games everyone’s talking about today!
          </p>
        </div>

        {/* View All Button */}
        <NavLink
          to="/app"
          className="text-secondary font-semibold hover:text-indigo-400 transition duration-200">
          View All →
        </NavLink>
      </div>

      {/* Game Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 text-center">
        {popularGames.map((game) => (
          <div
            key={game.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-indigo-500/30 hover:scale-105 transition-transform duration-300">
            <NavLink to={`/details/${game.id}`}>
              <img
                src={game.coverPhoto}
                alt={game.title}
                className="w-full h-48 object-cover rounded-xl mb-4" />
            </NavLink>

            <h2 className="text-xl font-bold text-white mb-1">{game.title}</h2>
            <p className="text-indigo-400 text-sm mb-2">{game.category}</p>
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
              ⭐ {game.ratings} / 5
            </p>

            <NavLink
              to={game.downloadLink}
              target="_blank"
              className="inline-block mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition">
              Download Now
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Popular;
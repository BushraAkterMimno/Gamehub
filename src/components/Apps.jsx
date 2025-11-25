import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Apps = () => {
  const [AppsGames, setAppsGames] = useState([]);

  // Load data from JSON file
  useEffect(() => {
    fetch("/AppsData.json")
      .then((res) => res.json())
      .then((data) => setAppsGames(data))
      .catch((error) => console.error("Error loading data:", error));
  }, []);

  return (
    <div className="my-16 px-6 md:px-12 lg:px-20">

      {/* Section Header */}
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold pb-2">Explore All Games</h1>
            <p className="text-accent">
                Discover trending and top-rated games in one place.
            </p>
        </div>

      {/* App Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 text-center">
        {AppsGames.map((app) => (
          <div
            key={app.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-indigo-500/30 hover:scale-105 transition-transform duration-300">
            <NavLink to={`/details/${app.id}`}>
              <img
                src={app.coverPhoto}
                alt={app.title}
                className="w-full h-48 object-cover rounded-xl mb-4" />
            </NavLink>

            <h2 className="text-xl font-bold text-white mb-1">{app.title}</h2>
            <p className="text-indigo-400 text-sm mb-2">{app.category}</p>
            <p className="text-gray-400 text-sm mb-3">
              ⭐ {app.ratings} / 5
            </p>

            <NavLink
              to={app.downloadLink}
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

export default Apps;
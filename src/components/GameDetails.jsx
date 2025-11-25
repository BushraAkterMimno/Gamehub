import React, { useEffect, useState } from "react";
import { useParams, NavLink, useNavigate } from "react-router-dom";

const GameDetails = () => {
  const { id } = useParams(); 
  const [game, setGame] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/PopularApps.json")
      .then((res) => res.json())
      .then((data) => {
        const selectedGame = data.find((item) => item.id === id);
        setGame(selectedGame);
      })
      .catch((error) => console.error("Error loading game:", error));
  }, [id]);

  if (!game) {
    return (
      <div className="text-center py-20 text-gray-400 text-lg">
        Loading game details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0b1a] text-white py-16 px-6 md:px-12 lg:px-24">
      <div className="relative max-w-5xl mx-auto bg-gray-900 rounded-2xl p-8 shadow-xl border border-gray-800">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-1 right-6 text-gray-300 hover:text-white bg-gray-700/40 hover:bg-gray-700 px-3 py-1 rounded-lg flex items-center gap-2"
        >Back 
          <span className="text-xl rotate-180 mt-1">←</span>
        </button>

        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full h-80 object-cover rounded-xl mb-8" />

        <h1 className="text-4xl font-bold mb-4">{game.title}</h1>
        <p className="text-indigo-400 text-lg mb-2">
          <span className="text-gray-400">Category: </span>{game.category}
        </p>

        <p className="text-yellow-400 font-semibold mb-4">
          <span className="text-gray-400 text-lg font-normal">Ratings: </span>
          ⭐ {game.ratings} / 5
        </p>

        <p className="text-gray-300 leading-relaxed mb-6">
          <span className="text-gray-400 text-lg">Description: </span>
          {game.description}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <p className="text-gray-400 mb-4 sm:mb-0 text-lg">
            Developer: <span className="text-white text-md">{game.developer}</span>
          </p>

          <NavLink
            to={game.downloadLink}
            target="_blank"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition text-center">
            Download Now
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default GameDetails;
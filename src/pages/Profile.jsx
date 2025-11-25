import React, { useContext } from "react";
import { FaUserCircle, FaEdit, FaGamepad, FaTrophy, FaSignOutAlt, FaArrowLeft } from "react-icons/fa";
import { AuthContext } from "../Provider/AuthProvider";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout Error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-gray-800/60 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-700 p-8">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-300 hover:text-white mb-6">
          <FaArrowLeft /> Back
        </button>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profile"
                className="rounded-full w-10 h-10 border-2 border-indigo-500 object-cover" />
            ) : (
              <FaUserCircle className="text-3xl text-indigo-500" />
            )}

            <div>
              <h2 className="text-3xl font-bold">{user?.displayName || "Your Name"}</h2>
              <p className="text-gray-400 text-sm">{user?.email || "Email not found"}</p>
            </div>
          </div>

          <button className="mt-4 md:mt-0 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2">
            <FaEdit /> Edit Profile
          </button>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900/80 p-5 rounded-xl border border-gray-700">
            <h3 className="text-lg font-semibold mb-2">Personal Info</h3>
            <p><span className="text-gray-400">Email:</span> {user?.email}</p>
            <p><span className="text-gray-400">Joined:</span> January 2024</p>
            <p><span className="text-gray-400">Country:</span> Bangladesh</p>
          </div>

          <div className="bg-gray-900/80 p-5 rounded-xl border border-gray-700">
            <h3 className="text-lg font-semibold mb-2">Gaming Stats</h3>
            <p><FaGamepad className="inline text-indigo-400 mr-2" /> Games Played: <span className="font-semibold">126</span></p>
            <p><FaTrophy className="inline text-yellow-400 mr-2" /> Achievements: <span className="font-semibold">38</span></p>
            <p><span className="text-gray-400">Rank:</span> Pro Gamer</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-900/80 p-5 rounded-xl border border-gray-700 mb-8">
          <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>🏆 Completed “Zombie Rush” Challenge – 2h ago</li>
            <li>🎮 Started playing “Battle Royale X” – 1d ago</li>
            <li>⭐ Earned new achievement “Sharp Shooter” – 3d ago</li>
          </ul>
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 mx-auto">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
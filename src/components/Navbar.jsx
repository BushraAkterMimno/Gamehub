import React, { useState, useContext } from "react";
import { FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import logo from "../assets/logo.png";
import MyLink from "./MyLink";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading } = useContext(AuthContext);

  if (loading) return null;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-20" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6 text-lg text-gray-700 font-medium">
            <MyLink to="/">Home</MyLink>
            <MyLink to="/app">App</MyLink>
            <MyLink to="/about">About</MyLink>
            <MyLink to="/contact">Contact</MyLink>

            {!user ? (
              <>
                <MyLink to="/login">
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                    Login
                  </button>
                </MyLink>
                <MyLink to="/register">
                  <button className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">
                    Register
                  </button>
                </MyLink>
              </>
            ) : (
              <MyLink to="/profile">
                {user?.photoURL ? (
                  <img
                    src={user?.photoURL}
                    alt="Profile"
                    className="rounded-full w-10 h-10 border-2 border-indigo-500 object-cover" />
                ) : (
                  <FaUserCircle className="text-3xl text-indigo-500" />
                )}
              </MyLink>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center lg:hidden">
            {user && (
              <MyLink to="/profile" className="mr-4">
                {user?.photoURL ? (
                  <img
                    src={user?.photoURL}
                    alt="Profile"
                    className="rounded-full w-10 h-10 border-2 border-indigo-500 object-cover" />
                ) : (
                  <FaUserCircle className="text-3xl text-indigo-500" />
                )}
              </MyLink>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none text-2xl">
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white shadow-md rounded-lg mt-2 p-4">
            <ul className="flex flex-col gap-4 text-gray-700 font-medium">
              <li><MyLink to="/">Home</MyLink></li>
              <li><MyLink to="/app">App</MyLink></li>
              <li><MyLink to="/about">About</MyLink></li>
              <li><MyLink to="/contact">Contact</MyLink></li>

              {!user && (
                <>
                  <li>
                    <MyLink to="/login">
                      <button className="bg-indigo-600 text-white w-full py-2 rounded-lg hover:bg-indigo-700 transition">
                        Login
                      </button>
                    </MyLink>
                  </li>
                  <li>
                    <MyLink to="/register">
                      <button className="bg-gray-900 text-white w-full py-2 rounded-lg hover:bg-gray-700 transition">
                        Register
                      </button>
                    </MyLink>
                  </li>
                </>
              )}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
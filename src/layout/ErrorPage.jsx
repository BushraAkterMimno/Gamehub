import React from "react";
import { NavLink } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">
      <h1 className="text-9xl font-extrabold mb-4">404</h1>
      <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
      <p className="text-gray-400 text-center mb-6">
        Oops! The page you are looking for does not exist. <br />
        It might have been moved or deleted. <br />
        Please check the <b>URL</b> or go back to the <b>Homepage</b>.
      </p>
      <NavLink
        to="/"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition"
      >
        Go Back Home
      </NavLink>
    </div>
  );
};

export default ErrorPage;
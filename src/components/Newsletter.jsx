import React, { useState } from "react";
import { FaEnvelopeOpenText } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter a valid email address!");
      return;
    }
    console.log("Subscribed with:", email);
    alert("Thank you for subscribing to our newsletter!");
    setEmail("");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white px-4 py-16">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 shadow-2xl w-full max-w-3xl text-center">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <FaEnvelopeOpenText className="text-6xl text-yellow-300 drop-shadow-lg" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-4">
          Subscribe to Our Gaming Newsletter 🎮
        </h1>
        <p className="text-lg text-gray-200 mb-8">
          Stay updated with the latest game releases, exclusive offers, and insider tips.
          Join thousands of gamers who get the best gaming content delivered straight to their inbox!
        </p>

        {/* Form */}
        <form 
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-3 rounded-lg w-full sm:w-2/3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)} />
          <button
            type="submit"
            className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 transition w-full sm:w-auto">
            Subscribe
          </button>
        </form>

        {/* Description */}
        <p className="text-sm text-gray-300 mt-6">
          We respect your privacy. No spam — only gaming updates you’ll love.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
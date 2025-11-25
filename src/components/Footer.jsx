import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router";
import logoImg from '../assets/logo.png'
import MyLink from "./MyLink";
function Footer() {
  return (
    <footer className="bg-black border-t text-white">
      <div className="w-11/12 mx-auto py-10 grid md:grid-cols-3 gap-6">
        
        
        <div className="space-y-3">
          <img src={logoImg} alt="" className="w-40"/>
          <p className="text-sm text-gray-500">
            Discover and download the best games around the world. 
            Join our growing community of gamers today!
          </p>
        </div>

        
        <div className="flex flex-col space-y-2">
          <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
          <MyLink to="/" className="text-sm hover:text-primary">Home</MyLink>
          <MyLink to="/app" className="text-sm hover:text-primary">App</MyLink>
          <MyLink to="/about" className="text-sm hover:text-primary">About</MyLink>
          <MyLink to="/contact" className="text-sm hover:text-primary">Contact</MyLink>
        </div>

      
        <div>
          <h3 className="font-semibold text-lg mb-2">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <MyLink to="https://www.facebook.com/" className="hover:text-blue-600"><FaFacebook /></MyLink>
            <MyLink to="https://x.com/home" className="hover:text-sky-400"><FaTwitter /></MyLink>
            <MyLink to="https://www.instagram.com/" className="hover:text-pink-500"><FaInstagram /></MyLink>
            <MyLink to="https://www.youtube.com/" className="hover:text-red-600"><FaYoutube /></MyLink>
          </div>
        </div>
      </div>

      <div className="border-t text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} GameHub. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
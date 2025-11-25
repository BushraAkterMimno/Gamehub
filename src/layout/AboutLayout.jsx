import React from "react";
import Navbar from "../components/Navbar";
import BannerImg from "../assets/img (11).jpeg";
import About from "../components/About";
import Footer from "../components/Footer";

const AboutLayout = () => {
    return (
        <>
        <Navbar></Navbar>
        <div>
            <img src={BannerImg} alt="About Banner" className="w-full h-full lg:h-200 object-cover" />
            <About></About>
            <Footer></Footer>
        </div>
        </>
    );
};

export default AboutLayout;
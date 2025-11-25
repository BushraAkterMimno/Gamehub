import React from "react";
import Navbar from "../components/Navbar";
import Img from "../assets/img (7).jpeg";
import Apps from "../components/Apps";
import Footer from "../components/Footer";

const AppLayout = () => {
    return (
        <>
        <Navbar></Navbar>
        <div>
            <img src={Img} alt="App Banner" className="w-full h-full lg:h-160 object-cover" />
        </div>
        <Apps></Apps>
        <Footer></Footer>
        </>
    );
};

export default AppLayout;
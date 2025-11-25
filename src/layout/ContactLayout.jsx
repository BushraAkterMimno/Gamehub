import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const ContactLayout = () => {
    return (
        <>
        <Navbar></Navbar>
        <Contact></Contact>
        <Footer></Footer>
        </>
    );
};

export default ContactLayout;
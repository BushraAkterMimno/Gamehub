import React from "react";
import Navbar from "../components/Navbar";
import HeroCarousel from "../components/HeroCarousel";
import Popular from "../components/Popular";
import Trending from "../components/Trending";
import Categorie from "../components/Categorie";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

const HomeLayout = () => {
    return (
        <>
        <Navbar></Navbar>
        <HeroCarousel></HeroCarousel>
        <Trending></Trending>
        <Popular></Popular>
        <Categorie></Categorie>
        <Newsletter></Newsletter>
        <Footer></Footer>
        </>
    );
};

export default HomeLayout;
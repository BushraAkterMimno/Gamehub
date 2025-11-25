import React from "react";
import Img1 from "../assets/img (5).jpeg";
import Img2 from "../assets/img (3).jpeg";
import Img3 from "../assets/img (10).jpeg";

const About = () => {
    return (
        <div className="space-y-20 px-4 md:px-16 py-10">

            {/* About Us Section */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-10">
                <div className="md:w-1/2 space-y-4">
                    <h3 className="text-indigo-600 font-semibold">About Us</h3>
                    <h1 className="text-3xl md:text-4xl font-bold">
                        We're on a mission to enable everyone to discover the joy of gaming
                    </h1>
                    <p className="text-gray-700">
                        At Gamehub, we believe that gaming is more than just a pastime; it's a way to connect, explore, and experience new worlds. Our mission is to make gaming accessible and enjoyable for everyone, regardless of age or skill level. Whether you're a casual player or a hardcore gamer, we strive to provide a platform that caters to your needs and enhances your gaming journey.
                    </p>
                    <p className="text-gray-700">
                        Join us as we explore the latest in gaming technology, share tips and tricks, and celebrate the vibrant community that makes gaming so special. Together, let's unlock new adventures and create unforgettable memories in the world of gaming.
                    </p>
                </div>
                <div className="md:w-1/2">
                    <img 
                        src={Img1} 
                        alt="About Us" 
                        className="w-full h-150 object-cover rounded-lg shadow-lg" />
                </div>
            </div>

            {/* Our Story Section */}
            <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="md:w-1/2">
                    <img 
                        src={Img3} 
                        alt="Our Story" 
                        className="w-full h-150 object-cover rounded-lg shadow-lg" />
                </div>
                <div className="md:w-1/2 space-y-4">
                    <h3 className="text-indigo-600 font-semibold">Story</h3>
                    <h1 className="text-3xl md:text-4xl font-bold">Our Story</h1>
                    <p className="text-gray-700">
                        Founded in 2023, Gamehub was born out of a passion for gaming and a desire to create a community where gamers of all backgrounds could come together. What started as a small project has grown into a thriving platform that serves thousands of gamers worldwide. Our team is dedicated to continuously improving our services and expanding our offerings to meet the evolving needs of the gaming community.
                    </p>
                    <p className="text-gray-700">
                        We are proud of the journey we've embarked on and are excited about the future of gaming. As we continue to grow, we remain committed to our core values of inclusivity, innovation, and community engagement. Thank you for being a part of our story.
                    </p>
                </div>
            </div>

            {/* Catalog Section */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-10">
                <div className="md:w-1/2 space-y-4">
                    <h3 className="text-indigo-600 font-semibold">Catalog</h3>
                    <h1 className="text-3xl md:text-4xl font-bold">Explore More of Our Catalog</h1>
                    <p className="text-gray-700">
                        Dive into our extensive catalog of games, featuring titles from various genres and platforms. Whether you're into action-packed adventures, immersive role-playing games, or casual indie titles, our curated selection has something for everyone. Explore new releases, timeless classics, and hidden gems that will keep you entertained for hours on end.
                    </p>
                    <p className="text-gray-700">
                        Our catalog is regularly updated to include the latest games and trends in the gaming industry. Stay ahead of the curve and discover your next favorite game with Gamehub. Happy gaming!
                    </p>
                </div>
                <div className="md:w-1/2">
                    <img 
                        src={Img2} 
                        alt="Game Catalog" 
                        className="w-full h-150 object-cover rounded-lg shadow-lg" />
                </div>
            </div>
        </div>
    );
};

export default About;
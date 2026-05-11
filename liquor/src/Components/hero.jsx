import React from "react";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <>
      <div className="relative w-full h-screen overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://preview.colorlib.com/theme/liquorstore/images/bg_2.jpg')",
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-4">

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif italic leading-tight">
            <span className="font-bold text-gray-400">Good</span>{" "}
            <span className="">Drink</span>{" "}
            <span className="font-bold text-gray-400">for Good</span>
          </h1>

          <h2 className="text-5xl md:text-7xl font-serif italic leading-tight mt-2">
            Moments.
          </h2>

          {/* Buttons */}
        

            {/* Bootstrap Button */}
           
              <Link to="/products" className="btn btn-danger px-4 py-2 shadow-lg text-white no-underline">Shop Now</Link>
        
        </div>
      </div>
    </>
  )
}
export default Hero;
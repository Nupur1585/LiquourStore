import React from "react";
import { Link } from "react-router-dom";
import Redcard from "../../Components/Redcard";
import DesireMeet from "../../Components/DesireMeet";
import TestimonialSlider from "../../Components/Reviews/reviews";
const About = () => {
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
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center text-white ">
        <h2 className="text-5xl md:text-7xl font-serif italic leading-tight mt-2">
          About Us
        </h2> 
        <Link to="/" className=" no-underline  !text-gray-400 no-underline hover:!text-red-400">
                             <span className="font-serif">Back To Home  </span></Link>

        <div  className="absolute bottom-0 left-0 w-full z-20" >
         <Redcard></Redcard>
         </div>
      </div>
       
    </div>
     <DesireMeet />
     <TestimonialSlider />
    </>
  );
};

export default About;
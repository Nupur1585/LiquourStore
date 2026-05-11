import React from "react";
import { Link } from "react-router-dom";
import Cards from "../../Components/Cards/cards";
import Brandy from "../Brandy/brandy";
import Rum from "../Rum/rum";
import Vodka from "../Vodka/vodka";
const Products = () => {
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

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center text-white  ">
          <h2 className="text-5xl md:text-7xl font-serif italic leading-tight  mt-2">
            Products.
          </h2>
          <Link to="/" className=" no-underline  !text-gray-400 no-underline hover:!text-red-400">
            <span className="font-serif">Back To Home  </span></Link>

        </div>
      </div>
      <div className="container-fluid x2 px-5">
        <div className="col-12 py-5" data-aos="fade-up-left" data-aos-delay="200">
          <div className="d-flex flex-column align-items-center">
            <h5 className="text-danger">Our Delightful offerings</h5>
            <h1 className="service"><b>Tastefully Yours</b></h1>
          </div>
        </div>
      </div>

      <Cards />
      <Brandy />
      <Rum />
      <Vodka />
    </>
  );
};

export default Products;
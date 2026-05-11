import React from "react";
import { Link } from "react-router-dom";
import "./home.css";
import Hero from "../../Components/hero";
import Redcard from "../../Components/Redcard";
import DesireMeet from "../../Components/DesireMeet";
import TestimonialSlider from "../../Components/Reviews/reviews";
import Cards from "../../Components/Cards/cards";


const Home = () => {
  const items = [
    {
      name: "Brandy",
      img: "https://preview.colorlib.com/theme/liquorstore/images/kind-1.jpg",
      path: "/brandy"
    },
    {
      name: "Rum",
      img: "https://preview.colorlib.com/theme/liquorstore/images/kind-3.jpg",
      path: "/rum"
    },
    {
      name: "Vodka",
      img: "https://preview.colorlib.com/theme/liquorstore/images/kind-5.jpg",
      path: "/vodka"
    },
    {
      name: "Whiskey",
      img: "https://preview.colorlib.com/theme/liquorstore/images/kind-6.jpg",
      path: "/brandy"
    },
  ];
  return (<>

    <Hero />
    <Redcard />
    <DesireMeet />
    {/* Tailwind Section */}
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="flex flex-wrap justify-center gap-10">
        {items.map((item, index) => (
          <div key={index} className="text-center">

            {/* Outer Circle */}
            <div className="w-40 h-40 rounded-full border-2 border-gray-300 flex items-center justify-center mx-auto hover:scale-105 transition duration-300">

              {/* Inner Circle */}
              <div className="w-32 h-32 rounded-full overflow-hidden">
                <Link to={item.path}>
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                </Link>
              </div>

            </div>

            {/* Title */}
            <h2 className="fs-5 mt-4 text-lg font-semibold">
              {item.name}
            </h2>

          </div>
        ))}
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
    <div className="d-flex align-items-center justify-content-center py-6 ">
      <Link to = "products" className="btn btn-danger px-4 py-2 shadow-lg text-white no-underline">View All Products</Link> 
    </div>

    <TestimonialSlider />
  </>)
}

export default Home;
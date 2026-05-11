import React, { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Roger Scott",
    role: "Marketing Manager",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    name: "John Doe",
    role: "UI Designer",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    name: "David Smith",
    role: "Developer",
    img: "https://randomuser.me/api/portraits/men/50.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    name: "Michael Lee",
    role: "Manager",
    img: "https://randomuser.me/api/portraits/men/60.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    name: "Chris Evans",
    role: "Engineer",
    img: "https://randomuser.me/api/portraits/men/70.jpg",
    text: "Far far away, behind the word mountains...",
  },
  {
    name: "Alex Brown",
    role: "Marketing Head",
    img: "https://randomuser.me/api/portraits/men/80.jpg",
    text: "Far far away, behind the word mountains...",
  },
];

const TestimonialSlider = () => {
  const [index, setIndex] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);

  // ✅ Handle screen size
  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 640) {
        setItemsPerSlide(1); // mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerSlide(2); // tablet
      } else {
        setItemsPerSlide(3); // desktop
      }
    };

    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  // ✅ Create slides dynamically
  const slides = [];
  for (let i = 0; i < testimonials.length; i += itemsPerSlide) {
    slides.push(testimonials.slice(i, i + itemsPerSlide));
  }

  // ✅ Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://preview.colorlib.com/theme/liquorstore/images/bg_4.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 py-10">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <h6 className="text-white text-sm sm:text-base">
            Testimonial
          </h6>
          <h1 className="text-white text-2xl sm:text-4xl font-bold">
            Happy Clients
          </h1>
        </div>

        {/* Slider */}
        <div className="overflow-hidden w-full max-w-6xl">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {slides.map((group, i) => (
              <div
                key={i}
                className="min-w-full flex justify-center gap-6 flex-wrap"
              >
                {group.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/20 backdrop-blur-md text-white p-6 rounded-xl w-full sm:w-[45%] lg:w-[30%]"
                  >
                    <div className="text-orange-500 text-3xl mb-3">
                      ❝
                    </div>

                    <p className="text-gray-300 mb-6 text-sm sm:text-base">
                      {item.text}
                    </p>

                    <div className="flex items-center gap-4">
                      <img
                        src={item.img}
                        alt=""
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white object-cover"
                      />
                      <div>
                        <h5 className="font-semibold text-base sm:text-lg">
                          {item.name}
                        </h5>
                        <p className="text-gray-400 text-xs sm:text-sm">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-3 mt-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${
                index === i ? "bg-orange-500" : "bg-gray-400"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;

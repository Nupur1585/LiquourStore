import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone, faPaperPlane, faGlobe } from "@fortawesome/free-solid-svg-icons";

const Contact = () => {
    const data = [
        { icon: faLocationDot, title: "Address:", text: "198 West 21th Street..." },
        { icon: faPhone, title: "Phone:", text: "+ 1235 2355 98" },
        { icon: faPaperPlane, title: "Email:", text: "info@yoursite.com" },
        { icon: faGlobe, title: "Website", text: "yoursite.com" },
    ];
    return (
        <>
            <div className="relative w-full h-full">

                {/* Background Image (Fixed) */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{
                        backgroundImage:
                            "url('https://preview.colorlib.com/theme/liquorstore/images/bg_2.jpg')",
                    }}
                ></div>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50"></div>

                {/* Scrolling Content */}
                <div className="relative z-10 flex flex-col items-center text-center text-white pt-40">
                     <h3 className="md:text-7xl font-serif italic leading-tight mt-3">
                        Contact Us.
                    </h3>
                     <Link to="/" className=" no-underline  !text-gray-400 no-underline hover:!text-red-400">
                                          <span className="font-serif">Back To Home  </span></Link>

                    {/* Extra content to enable scrolling */}

                </div>
            </div>

            <div className="bg-gray-100 py-16">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-10 text-center">
                        {data.map((item, index) => (
                            <div key={index}>
                                {/* Icon Circle */}
                                <div className="w-24 h-24 mx-auto flex items-center justify-center rounded-full bg-orange-700 text-white text-3xl">
                                    <FontAwesomeIcon icon={item.icon} className="text-white text-3xl" />
                                </div>

                                {/* Text */}
                                <h3 className="mt-6 text-lg font-semibold text-black">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-gray-600">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-gray-100 min-h-screen flex items-center justify-center px-4">
                <div className="w-full max-w-2xl bg-transparent">

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-serif mb-8 text-black text-center md:text-left">
                        Contact Us
                    </h1>

                    <form className="space-y-8">

                      

                            {/* Full Name */}
                            <div>
                                <label className="block text-xs md:text-sm tracking-widest text-orange-700 mb-2 uppercase">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-black py-2"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-xs md:text-sm tracking-widest text-orange-700 mb-2 uppercase">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-black py-2"
                                />
                            </div>

                       

                        {/* Subject */}
                        <div>
                            <label className="block text-xs md:text-sm tracking-widest text-orange-700 mb-2 uppercase">
                                Subject
                            </label>
                            <input
                                type="text"
                                placeholder="Subject"
                                className="w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-black py-2"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-xs md:text-sm tracking-widest text-orange-700 mb-2 uppercase">
                                Message
                            </label>
                            <textarea
                                rows="4"
                                placeholder="Message"
                                className="w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-black py-2 resize-none"
                            ></textarea>
                        </div>

                        {/* Button */}
                        <div className="text-center">
                        <button
                            type="submit"
                            className="bg-orange-700 text-white px-6 py-2 rounded hover:bg-orange-800 transition duration-300"
                        >
                            Send Message
                        </button>
                       </div>
                    </form>
                </div>
            </div>

        </>
    );
};
export default Contact;
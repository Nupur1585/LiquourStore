import React, { useState } from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [dropdown, setDropdown] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black text-white shadow-md ">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between ">

                {/* Logo */}
                <div className="text-3xl font-bold">
                    🍷 Liquor <span className="text-red-400">Store</span>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-6">
                    <li><Link to="/" className=" text-white no-underline  !text-white no-underline hover:!text-red-400">HOME</Link></li>
                    <li><Link to="/about" className=" text-white no-underline  !text-white no-underline hover:!text-red-400 ">ABOUT</Link></li>

                    {/* Dropdown */}

                    <li className="relative">
                        <button
                            onClick={() => setDropdown(!dropdown)}
                            className=" text-white  !text-white no-underline hover:!text-red-400"
                        >
                            PRODUCTS ▾
                        </button>

                        {dropdown && (
                            <ul className="absolute left-0 mt-2 bg-white text-black rounded shadow-lg w-40 z-50">
                                <li>
                                    <Link to="/products" className="text-black no-underline block  py-2  !text-white no-underline hover:!text-red-400">
                                        Products
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/cart" className="text-black no-underline block py-2   !text-white no-underline hover:!text-red-400">
                                        Cart
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/checkout" className="text-black no-underline block   !text-white no-underline hover:!text-red-400">
                                        Checkout
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </li>


                    <li><Link to="/contact" className=" text-white no-underline  !text-white no-underline hover:!text-red-400">CONTACT</Link></li>
                </ul>

                {/* Cart Button (Desktop) */}
                <div className="hidden md:block">
                    <Link to="/cart">
                        <button className="btn btn-outline-danger text-white no-underline px-3 py-2 rounded hover:bg-red-600">
                            🛒 Cart
                        </button>
                    </Link>
                </div>

                {/* Hamburger */}
                <div
                    className="md:hidden text-2xl cursor-pointer"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </div>
            </div>

            {/* Mobile Menu */}
            {open && (
                <ul className="md:hidden bg-black text-white px-4 pb-4 space-y-3">
                    <li><Link to="/" className="text-white no-underline hover:text-red-400"
                        onClick={() => setOpen(false)}>Home</Link></li>
                    <li><Link to="/about" className="text-white no-underline hover:text-red-400"
                        onClick={() => setOpen(false)}>About</Link></li>

                    {/* Mobile Dropdown */}
                    <li>
                        <button
                            onClick={() => setDropdown(!dropdown)}
                            className="w-full text-left"
                        >
                            Products ▾
                        </button>

                        {dropdown && (
                            <ul className="pl-4 mt-2 space-y-2">
                                <li><Link to="/products" className="text-white no-underline" onClick={() => setOpen(false)}>Products</Link></li>
                                <li><Link to="/checkout" className="text-white no-underline" onClick={() => setOpen(false)}>Cart</Link></li>
                                 <li><Link to="/cart" className="text-white no-underline" onClick={() => setOpen(false)}>Checkout</Link></li>
                            </ul>
                        )}
                    </li>

                    <li><Link to="/contact" className="text-white no-underline hover:text-red-400"
                        onClick={() => setOpen(false)}>Contact</Link></li>

                    {/* Cart Button Mobile */}
                    <li>
                        <Link to="/cart">
                            <button className="bg-red-500 text-white no-underline px-4 py-2 rounded hover:bg-red-600">
                                🛒 Cart
                            </button>
                        </Link>
                    </li>
                </ul>
            )}
        </nav>
    );
};

export default Navbar;
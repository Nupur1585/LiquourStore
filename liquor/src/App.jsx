import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone, faPaperPlane, faGlobe } from "@fortawesome/free-solid-svg-icons";
import Home from './Pages/Home/home';
import Navbar from './Components/Navbar/navbar';
import Footer from './Components/Footer/footer';
import About from './Pages/About/about';
import Brandy from './Pages/Brandy/brandy';
import Rum from './Pages/Rum/rum';
import Vodka from './Pages/Vodka/vodka';
import Products from './Pages/Products/products';
import Contact from './Pages/Contact/contact';

import { CartProvider } from './Components/cartcontext';
import Cart from './Pages/Cart/cart';
import Checkout from './Pages/checkout';



function App() {

  return (
    <>
    <CartProvider>
      <Router basename="/LiquourStore">
      <Navbar />
      <Routes>  
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/products" element={<Products />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/cart" element={<Cart />} />
         <Route path="/brandy" element={<Brandy />} />
         <Route path="/rum" element={<Rum />} />
         <Route path="/vodka" element={<Vodka />} />
         <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
      </Router>
    </CartProvider>
    </>
  )
}

export default App;

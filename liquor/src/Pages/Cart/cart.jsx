import React, { useContext } from "react";
import { CartContext } from "../../Components/cartcontext";
import { Link } from "react-router-dom";
const Cart = () => {
  const { cart, addToCart, decreaseQty, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="container py-20">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <h3 className="text-red-500">No items in cart</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-4 p-4 border rounded"
            >
              {/* Left side */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />

                <div>
                  <h5 className="font-semibold">{item.name}</h5>
                  <p>
                    ${item.price} x {item.qty}
                  </p>
                </div>
              </div>

              {/* Right side */}
              <div className="flex items-center gap-3">
  
  {/* Decrease */}
  <button
    onClick={() => decreaseQty(item.id)}
    className="bg-gray-300 px-3 py-1 rounded"
  >
    -
  </button>

  {/* Quantity */}
  <span className="font-bold">{item.qty}</span>

  {/* Increase */}
  <button
    onClick={() => addToCart(item)}
    className="bg-green-500 text-white px-3 py-1 rounded"
  >
    +
  </button>

</div>
            </div>
          ))}

          <h4 className="mt-6 text-xl font-bold">
            Total: ${total.toFixed(2)}
          </h4>
          <Link
            to="/checkout"
            className="inline-block text-white no-underline mt-6 bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition"
          >
            Proceed to Checkout
          </Link>
        </>
      )}
    </div>
  );
};

export default Cart;




// import React from "react";
// import { Link } from "react-router-dom";
// const Cart = () => {
//     return(
//         <>
//         <div className="relative w-full h-full">

//                 {/* Background Image (Fixed) */}
//                 <div
//                     className="absolute inset-0 bg-cover bg-center bg-fixed"
//                     style={{
//                         backgroundImage:
//                             "url('https://preview.colorlib.com/theme/liquorstore/images/bg_2.jpg')",
//                     }}
//                 ></div>

//                 {/* Dark Overlay */}
//                 <div className="absolute inset-0 bg-black/50"></div>

//                 {/* Scrolling Content */}
//                 <div className="relative z-10 flex flex-col items-center text-center text-white pt-40">
//                      <h3 className="md:text-7xl font-serif italic leading-tight mt-3">
//                        My Cart.
//                     </h3>
//                     <Link to="/" className=" no-underline  !text-gray-400 no-underline hover:!text-red-400">
//                      <span className="font-serif">Back To Home  </span></Link>
                   

//                     {/* Extra content to enable scrolling */}

//                 </div>
//             </div>
//         </>
//     );
// };
// export default Cart;
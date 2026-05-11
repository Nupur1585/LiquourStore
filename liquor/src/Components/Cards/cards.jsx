import React, { useContext } from "react";
import { CartContext } from "../cartcontext";



const products = [
  {
    id: 1,
    category: "Rum",
    name: "Bacardi 151",
    price: 69,
    image: "https://preview.colorlib.com/theme/liquorstore/images/prod-1.jpg",
  },
  {
    id: 2,
    category: "Whiskey",
    name: "Jameson Irish Whiskey",
    price: 69,
    image: "https://preview.colorlib.com/theme/liquorstore/images/prod-8.jpg",
  },
  {
    id: 3,
    category: "Rum",
    name: "Citadelle",
    price: 69,
    image: "https://preview.colorlib.com/theme/liquorstore/images/prod-3.jpg",
  },
  {
    id: 4,
    category: "Whiskey",
    name: "Black Label",
    price: 69,
    image: "https://preview.colorlib.com/theme/liquorstore/images/prod-5.jpg",
  },
  {
    id: 5,
    category: "Rum",
    name: "Old Monk",
    price: 69,
    image: "https://preview.colorlib.com/theme/liquorstore/images/prod-7.jpg",
  },
  {
    id: 6,
    category: "Whiskey",
    name: "Screwball",
    price: 69,
    image: "https://preview.colorlib.com/theme/liquorstore/images/prod-10.jpg",
  },
  {
    id: 7,
    category: "Rum",
    name: "The Glenlivet",
    price: 69,
    image: "https://preview.colorlib.com/theme/liquorstore/images/prod-4.jpg",
  },
  {
    id: 8,
    category: "Vodka",
    name: "Blue Diamond",
    price: 69,
    image: "https://s.yimg.com/ny/api/res/1.2/TOzLbAJCMi8xJH0Ex1diAA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTY0MDtoPTk1OA--/https://media.zenfs.com/en/accesswire.ca/07e9662386583b1cd99031cffc99cdd3",
  },
];

const Cards = () => {
  const {cart , addToCart ,decreaseQty} = useContext(CartContext);

  return (
    <div className="container">
      <div className="row">

       {products.map((item) => {
  const cartItem = cart.find((c) => c.id === item.id); // 👈 ADD HERE

  return (
    <div key={item.id} className="col-md-3 mb-4">
      <div className="d-flex flex-column align-items-center">

        {/* Image */}
        <div>
          <img
            src={item.image}
            className="card-img-top rounded-2"
            alt={item.name}
          />
        </div>

        {/* Content */}
        <div className="d-flex flex-column align-items-center">
          <h6 className="text-danger">{item.category}</h6>
          <h4>{item.name}</h4>
          <h5>${item.price}.00</h5>

          {cartItem ? (
  <div className="flex items-center gap-3 mt-3">
    
    {/* Minus */}
    <button
      onClick={() => decreaseQty(item.id)}
      className="px-3 py-1 bg-gray-300 rounded"
    >
      -
    </button>

    {/* Quantity */}
    <span className="font-bold">{cartItem.qty}</span>

    {/* Plus */}
    <button
      onClick={() => addToCart(item)}
      className="px-3 py-1 bg-green-500 text-white rounded"
    >
      +
    </button>

  </div>
) : (
  <button
    onClick={() => addToCart(item)}
    className="mt-3 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
  >
    Add to Cart
  </button>
)}

        </div>
      </div>
    </div>
  );
})}

      </div>
    </div>
  );
};

export default Cards;
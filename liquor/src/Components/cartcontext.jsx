import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  // 🔹 Load from localStorage on first render
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 🔹 Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ➕ Add to cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // ❌ Remove item
  const removeFromCart = (id) => {
  setCart((prevCart) => prevCart.filter((item) => item.id !== id));
};
const decreaseQty = (id) => {
  setCart((prevCart) => {
    return prevCart
      .map((item) => {
        if (item.id === id) {
          if (item.qty > 1) {
            return { ...item, qty: item.qty - 1 };
          } else {
            return null; // remove if qty = 1
          }
        }
        return item;
      })
      .filter(Boolean); // removes null
  });
};

  return (
    <CartContext.Provider value={{ cart, addToCart, decreaseQty, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
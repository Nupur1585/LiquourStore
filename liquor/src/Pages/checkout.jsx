import { useContext, useState } from "react";
import { CartContext } from "../Components/cartcontext";

const Checkout = () => {
  const { cart, setCart } = useContext(CartContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    payment: "cod",
    cardNumber: "",
    upiId: "",
  });

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🧾 Generate Invoice File
const generateInvoice = () => {
  const date = new Date().toLocaleString();

  const invoiceWindow = window.open("", "_blank");

  invoiceWindow.document.write(`
    <html>
      <head>
        <title>Invoice</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
          }
          .invoice-box {
            max-width: 800px;
            margin: auto;
            border: 1px solid #eee;
            padding: 20px;
          }
          h1 {
            text-align: center;
          }
          .details, .items {
            margin-top: 20px;
          }
          .items table {
            width: 100%;
            border-collapse: collapse;
          }
          .items th, .items td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
          }
          .total {
            text-align: right;
            margin-top: 20px;
            font-size: 18px;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="invoice-box">
          <h1>Invoice</h1>

          <div class="details">
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Name:</strong> ${formData.name}</p>
            <p><strong>Phone:</strong> ${formData.phone}</p>
            <p><strong>Address:</strong> ${formData.address}, ${formData.city}, ${formData.zip}</p>
            <p><strong>Payment:</strong> ${formData.payment.toUpperCase()}</p>
          </div>

          <div class="items">
            <table>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>

              ${cart
                .map(
                  (item) => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.qty}</td>
                  <td>$${item.price}</td>
                  <td>$${(item.price * item.qty).toFixed(2)}</td>
                </tr>
              `
                )
                .join("")}
            </table>
          </div>

          <div class="total">
            Grand Total: $${total.toFixed(2)}
          </div>

          <p style="text-align:center; margin-top:30px;">
            Thank you for your purchase!
          </p>
        </div>

        <script>
          window.print();
        </script>
      </body>
    </html>
  `);

  invoiceWindow.document.close();
};

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (formData.payment === "card" && !formData.cardNumber) {
      alert("Enter card number");
      return;
    }

    if (formData.payment === "upi" && !formData.upiId) {
      alert("Enter UPI ID");
      return;
    }

    // Generate invoice
    generateInvoice();

    alert("Order placed successfully!");

    // Clear cart
    setCart([]);
  };

  return (
    <div className="container py-20">
      <h2 className="text-3xl font-bold mb-10">Checkout</h2>

      {cart.length === 0 ? (
        <h3 className="text-red-500">Your cart is empty</h3>
      ) : (
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-white p-6 shadow rounded"
          >
            <h3 className="text-xl font-semibold">Billing Details</h3>

            <input name="name" placeholder="Full Name" onChange={handleChange} required className="w-full border p-3 rounded" />
            <input name="email" type="email" placeholder="Email" onChange={handleChange} required className="w-full border p-3 rounded" />
            <input name="phone" placeholder="Phone" onChange={handleChange} required className="w-full border p-3 rounded" />
            <textarea name="address" placeholder="Address" onChange={handleChange} required className="w-full border p-3 rounded" />

            <div className="grid grid-cols-2 gap-4">
              <input name="city" placeholder="City" onChange={handleChange} required className="border p-3 rounded" />
              <input name="zip" placeholder="ZIP" onChange={handleChange} required className="border p-3 rounded" />
            </div>

            {/* 💳 PAYMENT OPTIONS */}
            <div>
              <h4 className="font-semibold mb-2">Payment Method</h4>

              <label className="block">
                <input type="radio" name="payment" value="cod" defaultChecked onChange={handleChange} /> Cash on Delivery
              </label>

              <label className="block">
                <input type="radio" name="payment" value="card" onChange={handleChange} /> Card
              </label>

              <label className="block">
                <input type="radio" name="payment" value="upi" onChange={handleChange} /> UPI
              </label>
            </div>

            {/* Conditional Fields */}
            {formData.payment === "card" && (
              <input
                name="cardNumber"
                placeholder="Card Number"
                onChange={handleChange}
                className="w-full border p-3 rounded"
              />
            )}

            {formData.payment === "upi" && (
              <input
                name="upiId"
                placeholder="example@upi"
                onChange={handleChange}
                className="w-full border p-3 rounded"
              />
            )}

            <button className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700">
              Place Order
            </button>
          </form>

          {/* SUMMARY */}
          <div className="bg-gray-100 p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

            {cart.map((item) => (
              <div key={item.id} className="flex justify-between mb-3">
                <span>{item.name} × {item.qty}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}

            <hr className="my-4" />

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
import { useContext } from "react";
import { CartContext } from "../../Components/cartcontext";

const brandy = [
   {
      id: 1,  
      name: "Courvoisier Cognac",
      price: 69,
      image: "https://lh3.googleusercontent.com/D5DS2GYGxG66P2-7y-uFV6SNDQ96U8mYwpx-XcSa3BSHAPFSiPjnfc1WNAW97quY4PWeFyjtZRfs6eswu-IxZr7hIpM=w360-rw",
    },
    {
      id: 2,
      name: "Cognac Brandy",
      price: 69,
      image: "https://wikiliq.org/wp-content/uploads/2021/06/Best-Brandy-Brands.jpeg",
    },
    {
      id: 3,
      name: "Hennessy",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2024/03/65e9a5910b5ed31e02f78cb9_1709811089947.jpg",
    },
    {
      id: 4,
      name: "Remy Martin",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2024/03/65e9a5910b5ed31e02f78cbc_1709811089951.jpg",
    },
 {
      id: 5, 
      name: "Martell",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2024/03/65e9a8110b5ed31e02f78dc1_1709811729522.jpg",
    },
    {
      id: 6,   
      name: "Torres Brandy",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2024/03/65e9a5920b5ed31e02f78cbe_1709811090600.jpg",
    },
    {
      id: 7,    
      name: "St-Remy",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2024/03/65e9a5920b5ed31e02f78cbd_1709811090556.jpg",
    },
    {
      id: 8,   
      name: "McDowells",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2024/03/65eaa9866cd1eb33abd8eb40_1709877638576.jpg",
    },
];

const Brandy = () => {

  const {  cart, addToCart, decreaseQty} = useContext(CartContext);
   const getQty = (id) => {
    const found = cart.find((i) => i.id === id);
    return found ? found.qty : 0;
  };
  return (
    <div
      className="min-h-screen bg-cover bg-center relative py-20"
      style={{
        backgroundImage:
          "url('https://th.bing.com/th/id/OIP.tfAEm1jbkCmbBesrV8z4oAHaFj?w=245&h=184&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 container flex flex-col justify-center items-center h-full text-center ">
 <p className="text-3xl text-white"> “Fine brandy isn’t rushed<span className=" text-danger px-2 ">it’s earned</span>”</p>
     
       
        <div className="row mt-2">
         {brandy.map((item) => {
  const qty = getQty(item.id);   // ✅ DEFINE HERE

  return (
    <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      
      <div className="rounded-xl shadow-md overflow-hidden">
        
        <img src={item.image} alt={item.name} className="w-full h-56 object-cover" />

        <div className="p-4 text-white text-center">
          <h4>{item.name}</h4>
          <p>${item.price}</p>

          {/* ✅ USE qty AFTER DEFINING */}
          {qty === 0 ? (
            <button
              onClick={() => addToCart(item)}
              className="mt-3 px-4 py-2 bg-red-500 text-white rounded"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex justify-center items-center gap-3 mt-3">
              
              <button
                onClick={() => decreaseQty(item.id)}
                className="bg-gray-300 px-3 py-1 rounded"
              >
                -
              </button>

              <span className="font-bold">{qty}</span>

              <button
                onClick={() => addToCart(item)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                +
              </button>

            </div>
          )}
        </div>

      </div>
    </div>
  );
})}
        </div>

      </div>
    </div>
  );
};

export default Brandy;
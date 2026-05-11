import { CartContext } from "../../Components/cartcontext";
import { useContext } from "react";

const rum = [
    {
      id: 1,
      name: "Old Monk",
      price: 69,
      image: "https://preview.colorlib.com/theme/liquorstore/images/prod-7.jpg",
    },
    {
      id: 2,
      name: "Citadelle",
      price: 69,
      image: "https://preview.colorlib.com/theme/liquorstore/images/prod-3.jpg",
    },
    {
      id: 3, 
      name: "El Dorado",
      price: 69,
      image: "https://elitetraveler.com/wp-content/uploads/sites/8/2024/07/ELDORADO0768V1CROPcrop-1280x960.jpg",
    },
     {
      id: 4,
      name: "Bacardi 151",
      price: 69,
      image: "https://preview.colorlib.com/theme/liquorstore/images/prod-1.jpg",
    },
 {
      id: 5,
      name: "The Glenlivet",
      price: 69,
      image: "https://preview.colorlib.com/theme/liquorstore/images/prod-4.jpg",
    },
    {
      id: 6,   
      name: "Brugal Maestro Reserva",
      price: 69,
      image: "https://elitetraveler.com/wp-content/uploads/sites/8/2024/07/Brugal_maestro_Reserva_Rum.webp",
    },
    {
      id: 7,    
      name: "Rock Paper",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2025/08/68944b9fe20bf6486ebb210c_1754549151883.jpg",
    },
    {
      id: 8,   
      name: "Sitara White Rum",
      price: 69,
      image: "https://imgmediagumlet.lbb.in/media/2024/10/66fe7114c76e4134bd05672c_1727951124099.jpg",
    },
];

const Rum = () => {
  
    const { addToCart } = useContext(CartContext);
  return (
    <>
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
 <p className="text-3xl text-white"> “A good rum doesn’t rush<span className=" text-danger px-2 ">it flows</span>”</p>
     
       
        <div className="row mt-2">
          {rum.map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">

              <div className=" rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition duration-300">

                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-4 text-center text-white">
                  <h4 className=" ">
                    {item.name}
                  </h4>

                  <p className="text-gray-500 mt-1 text-white">
                    ${item.price}
                  </p>

                  <button
                    onClick={() => addToCart(item)}
                    className="mt-3 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                  >
                    Add to Cart
                  </button>
                </div>

              </div>


            </div>
          ))}
        </div>

      </div>
    </div></>
  );
};

export default Rum;
import { useContext } from "react";
import { CartContext } from "../../Components/cartcontext";

const vodka = [
  {
      id: 1, 
      name: "Beluga Gold Line",
      price: 89,
      image: "https://www.instacart.com/image-server/1864x1864/www.instacart.com/assets/domains/product-image/file/large_f8442e91-9798-4b4d-b494-99b8deb33012.jpg",
    },
    {
      id: 2,
      name: "Blue Diamond",
      price: 69,
      image: "https://s.yimg.com/ny/api/res/1.2/TOzLbAJCMi8xJH0Ex1diAA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTY0MDtoPTk1OA--/https://media.zenfs.com/en/accesswire.ca/07e9662386583b1cd99031cffc99cdd3",
    },
    {
      id: 3,
      name: "Ketel One",
      price: 69,
      image: "https://onshorecellars.com/cdn/shop/files/Ketel_One_Martini.jpg?v=1732103606&width=1080",
    },
    {
      id: 4,
      name: "Short Story",
      price: 69,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb2Jh5qo8jAjcuSwI21_-vwDlxY6dakA4Pog&s",
    },
 {
      id: 5,
      category: "Vodka",
      name: "Absolute Raspberri",
      price: 69,
      image: "https://images.unsplash.com/photo-1595389052717-08d8a0b67907?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHw3fHxhYnNvbHV0fGVufDB8fHx8MTY5NTM1OTY2Nnww&ixlib=rb-4.0.3&fm=jpg&w=2391&h=2988&fit=max",
    },
    {
      id: 6,   
      name: "Tito's Handmade Vodka",
      price: 69,
      image: "https://bodegaslacatedral.com/cdn/shop/files/Tito_sVodka70cl_bodegaslacatedral.jpg?v=1705753568&width=1214",
    },
    {
      id: 7,    
      name: "Louis Jadot Bourgogne Blanc",
      price: 69,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROBFqs1KZRTf8nF5UruwZzRDF8v6dXnMrmrQ&s",
    },
    {
      id: 8,   
      name: "Svedka Vodka",
      price: 69,
      image: "https://www.just-drinks.com/wp-content/uploads/sites/29/2021/07/SVEDKA-Vodka-Soda.jpg",
    },
];
const Vodka = () => {
   const { addToCart } = useContext(CartContext);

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
 <p className="text-3xl text-white"> “Freeze the moment with<span className=" text-danger px-2 ">vodka</span>”</p>
     
       
        <div className="row mt-2">
          {vodka.map((item) => (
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
    </div>
  );
};

export default Vodka;
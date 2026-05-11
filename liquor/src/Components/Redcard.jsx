 import React from "react";
 const Redcard = () => {
   return(
    <>
     <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3">
        
        {/* Item 1 */}
        <div className="bg-[#b3472e] text-white p-10 flex flex-col items-start gap-4">
          
          <h2 className="text-xl font-semibold tracking-wide uppercase">
            Online Support 24/7
          </h2>
          <p className="text-sm leading-7 text-gray-200">
            A small river named Duden flows by their place and supplies it with
            the necessary regelialia.
          </p>
        </div>

        {/* Item 2 */}
        <div className="bg-[#a63f27] text-white p-10 flex flex-col items-start gap-4">
          
          <h2 className="text-xl font-semibold tracking-wide uppercase">
            Money Back Guarantee
          </h2>
          <p className="text-sm leading-7 text-gray-200">
            A small river named Duden flows by their place and supplies it with
            the necessary regelialia.
          </p>
        </div>

        {/* Item 3 */}
        <div className="bg-[#993a23] text-white p-10 flex flex-col items-start gap-4">
          
          <h2 className="text-xl font-semibold tracking-wide uppercase">
            Free Shipping & Return
          </h2>
          <p className="text-sm leading-7 text-gray-200">
            A small river named Duden flows by their place and supplies it with
            the necessary regelialia.
          </p>
        </div>

      </div>
    </div>
    </>
   )
}
export default Redcard;
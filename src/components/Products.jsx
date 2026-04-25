import { motion } from "framer-motion";

const Products = () => {
  const products = [
    {
      name: "Premium Coffee Beans",
      price: "₹499",
      desc: "Fresh roasted arabica beans",
      img: "https://images.unsplash.com/photo-1507133750040-4a8f57021571",
    },
    {
      name: "Coffee Mug",
      price: "₹299",
      desc: "Minimal ceramic mug",
      img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5",
    },
    {
      name: "Espresso Machine",
      price: "₹12,999",
      desc: "Barista level home machine",
      img: "https://images.unsplash.com/photo-1581068106019-5aa70c6ab424?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RXNwcmVzc28lMjBNYWNoaW5lfGVufDB8fDB8fHww",
    },
    {
      name: "Gift Coffee Box",
      price: "₹899",
      desc: "Perfect coffee gift set",
      img: "https://images.unsplash.com/photo-1573068012813-e4c7558d8765?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R2lmdCUyMENvZmZlZSUyMEJveHxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  return (
    <section className="relative py-28 bg-[#0b0706] overflow-hidden">

      {/* glow background */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-yellow-500/20 blur-[140px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-14">
          <p className="text-yellow-400 tracking-widest text-sm">
            — COFFEE STORE —
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Premium Merchandise
          </h2>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-white/10"
            >

              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  className="w-full h-40 object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4">

                <h3 className="text-white font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  {item.desc}
                </p>

                <div className="flex justify-between items-center mt-4">

                  <span className="text-yellow-400 font-bold">
                    {item.price}
                  </span>

                  <button className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm hover:scale-105 transition">
                    Buy
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Products;
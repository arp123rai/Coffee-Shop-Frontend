import { motion } from "framer-motion";

const Menu = () => {
  const menuItems = [
    {
      name: "Espresso Shot",
      price: "₹120",
      tag: "Strong",
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
    },
    {
      name: "Cappuccino",
      price: "₹180",
      tag: "Creamy",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    },
    {
      name: "Latte",
      price: "₹200",
      tag: "Smooth",
      img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGF0dGV8ZW58MHx8MHx8fDA%3D"
    },
    {
      name: "Cold Brew",
      price: "₹220",
      tag: "Chilled",
      img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
    },
    {
      name: "Mocha",
      price: "₹240",
      tag: "Sweet",
      img: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13"
    },
    {
      name: "Americano",
      price: "₹150",
      tag: "Classic",
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QW1lcmljYW5vfGVufDB8fDB8fHww"
    },
  ];

  return (
    <section className="relative py-28 bg-[#0f0b09] overflow-hidden">

      {/* background glow */}
      <div className="absolute top-[-120px] right-[-120px] w-[300px] h-[300px] bg-yellow-500/20 blur-[130px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-14">
          <p className="text-yellow-400 tracking-widest text-sm">
            — DAILY MENU —
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Crafted Coffee Selection
          </h2>
        </div>

        {/* CATEGORY CHIPS */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {["All", "Hot", "Cold", "Premium", "Classic"].map((cat, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-white/5 text-gray-300 rounded-full text-sm hover:bg-yellow-500 hover:text-black transition cursor-pointer"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* MENU GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg border border-white/10 cursor-pointer"
            >

              {/* IMAGE (INSIDE CARD ✔) */}
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  className="w-full h-40 object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <div className="flex justify-between items-center">
                  <h3 className="text-white font-semibold text-lg">
                    {item.name}
                  </h3>

                  <span className="text-yellow-400 font-bold">
                    {item.price}
                  </span>
                </div>

                <p className="mt-3 text-gray-400 text-sm">
                  {item.tag}
                </p>

                {/* DOT ANIMATION */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-2 h-2 bg-yellow-400 rounded-full mt-4"
                />

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Menu;
import { motion } from "framer-motion";

const Machines = () => {
  return (
    <section className="relative py-28 bg-[#0d0a09] overflow-hidden">

      {/* 🔥 diagonal background shape */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute w-[150%] h-[300px] bg-gradient-to-r from-yellow-500/10 to-transparent rotate-[-10deg] top-20 left-[-20%]"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6">

        {/* TOP LABEL */}
        <div className="text-center mb-14">
          <p className="text-yellow-400 tracking-widest text-sm">
            — BREWING TECHNOLOGY —
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Machines That Define Quality
          </h2>
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid md:grid-cols-2 items-center gap-16">

          {/* LEFT IMAGE STACK (unique layered look) */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >

            {/* back card */}
            <div className="absolute w-[250px] h-[320px] bg-yellow-500/10 rounded-2xl rotate-[-10deg]"></div>

            {/* middle card */}
            <div className="absolute w-[260px] h-[340px] bg-white/5 rounded-2xl rotate-[8deg]"></div>

            {/* main image */}
            <motion.img
              src="https://plus.unsplash.com/premium_photo-1664297862120-9dc0f3d554c7?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="w-[260px] md:w-[300px] rounded-2xl shadow-2xl z-10"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >

            <h3 className="text-2xl md:text-4xl font-bold text-white">
              Precision. Power. Perfection.
            </h3>

            <p className="mt-5 text-gray-300 leading-relaxed">
              Our machines are engineered for consistency and taste accuracy.
              Every cup is brewed under perfect pressure and temperature control.
            </p>

            {/* highlight stats */}
            <div className="mt-8 flex flex-wrap gap-6 justify-center md:justify-start">

              <div>
                <h4 className="text-yellow-400 text-2xl font-bold">98%</h4>
                <p className="text-gray-400 text-sm">Accuracy</p>
              </div>

              <div>
                <h4 className="text-yellow-400 text-2xl font-bold">24/7</h4>
                <p className="text-gray-400 text-sm">Performance</p>
              </div>

              <div>
                <h4 className="text-yellow-400 text-2xl font-bold">5★</h4>
                <p className="text-gray-400 text-sm">Rating</p>
              </div>

            </div>

            <button className="mt-8 bg-yellow-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
              Explore Machines
            </button>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Machines;
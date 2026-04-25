import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-[#120c0a] via-[#1f1411] to-[#0c0706]">

      {/* 🔥 coffee grain texture effect */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/coffee.png')]"></div>

      {/* 🔥 warm glow blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-[300px] h-[300px] bg-orange-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] bg-yellow-500/20 blur-[120px] rounded-full"></div>

      <div className="relative max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGE (no frame look) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">

              {/* soft glow behind image */}
              <div className="absolute inset-0 bg-yellow-500/20 blur-2xl rounded-full"></div>

              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
                className="relative w-[300px] md:w-[380px] rounded-full shadow-2xl"
              />
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >

            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Crafted Coffee Experience
            </h2>

            <p className="mt-5 text-gray-300 leading-relaxed">
              We bring a premium café experience with rich aroma, smooth taste,
              and handcrafted brewing techniques inspired by global coffee culture.
            </p>

            {/* highlights */}
            <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">

              <span className="bg-white/10 px-4 py-2 rounded-full text-sm text-gray-200">
                Premium Beans
              </span>

              <span className="bg-white/10 px-4 py-2 rounded-full text-sm text-gray-200">
                Fresh Brew
              </span>

              <span className="bg-white/10 px-4 py-2 rounded-full text-sm text-gray-200">
                Expert Baristas
              </span>

            </div>

            <button className="mt-8 bg-yellow-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
              Explore More
            </button>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
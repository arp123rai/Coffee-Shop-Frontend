import { motion } from "framer-motion";

const Hero = () => {
  return (
   <div className="relative h-screen w-full pt-20 overflow-hidden">

      {/* 🔥 BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
        className="absolute w-full h-full object-cover"
      />

      {/* 🔥 DARK + GRADIENT OVERLAY */}
      <div className="absolute w-full h-full bg-gradient-to-r from-black/80 via-black/60 to-black/30"></div>

      {/* 🔥 CONTENT */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-16">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-xl text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Brewed to <span className="text-yellow-400">Perfection</span>
          </h1>

          <p className="mt-4 text-gray-300">
            Experience rich aroma and smooth taste crafted by experts.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-yellow-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
              Order Now
            </button>

            <button className="border px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
              Explore Menu
            </button>
          </div>
        </motion.div>

        {/* 🔥 RIGHT SIDE UNIQUE DESIGN */}
        <div className="relative mt-10 md:mt-0 w-[300px] h-[300px] flex items-center justify-center">

          {/* ROTATING RINGS */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="absolute w-[320px] h-[320px] border border-yellow-400/30 rounded-full"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="absolute w-[250px] h-[250px] border border-white/10 rounded-full"
          />

          {/* FLOATING COFFEE IMAGE */}
          <motion.img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
            className="w-48 rounded-full shadow-2xl border-4 border-white/20"
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
 <motion.div
            className="absolute top-0 left-0 w-6 h-6 bg-yellow-400 rounded-full"
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          />

          <motion.div
            className="absolute bottom-0 right-0 w-4 h-4 bg-white rounded-full"
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
          />
        </div>
      </div>

      {/* 🔥 BOTTOM FADE (extra premium look) */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>

    </div>
  );
};

export default Hero;
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative bg-[#0b0706] text-white pt-20 pb-10 overflow-hidden">

      {/* background glow */}
      <div className="absolute top-[-80px] left-[-80px] w-[250px] h-[250px] bg-yellow-500/20 blur-[130px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6">

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-yellow-400">
              ☕ Coffee House
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              We craft premium coffee experiences with passion, precision, and love.
              Every cup tells a story.
            </p>
          </motion.div>

          {/* LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-2 text-gray-400">
              {["Home", "About", "Menu", "Products", "Contact"].map((item, i) => (
                <li
                  key={i}
                  className="hover:text-yellow-400 transition cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>

            <p className="text-gray-400">
              📍 Lucknow, India
            </p>

            <p className="text-gray-400 mt-2">
              📞 +91 98765 43210
            </p>

            <p className="text-gray-400 mt-2">
              ✉️ coffee@brand.com
            </p>

            {/* social */}
            <div className="flex gap-4 mt-5">

              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black cursor-pointer transition">
                f
              </span>

              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black cursor-pointer transition">
                in
              </span>

              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black cursor-pointer transition">
                ig
              </span>

            </div>

          </motion.div>

        </div>

        {/* bottom line */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Coffee House. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
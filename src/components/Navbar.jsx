import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  // 🔥 scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = ["Home", "About", "Products", "Menu", "Contact"];

  return (
    <div
      className={`fixed w-full z-50 px-6 md:px-16 py-4 flex justify-between items-center transition-all duration-300 
      ${scroll ? "bg-black/70 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
    >
      {/* LOGO */}
      <h1 className="text-xl md:text-2xl font-bold text-white">
        ☕ Outspoken
      </h1>

      {/* DESKTOP MENU */}
      <ul className="hidden md:flex gap-8 text-white">
        {menuItems.map((item, i) => (
          <li
            key={i}
            className="cursor-pointer relative group"
          >
            {item}
            {/* hover underline animation */}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all group-hover:w-full"></span>
          </li>
        ))}
      </ul>

      {/* MOBILE MENU BUTTON */}
      <div
        className="md:hidden flex flex-col gap-1 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span className={`w-6 h-[2px] bg-white transition ${open && "rotate-45 translate-y-1.5"}`}></span>
        <span className={`w-6 h-[2px] bg-white transition ${open && "opacity-0"}`}></span>
        <span className={`w-6 h-[2px] bg-white transition ${open && "-rotate-45 -translate-y-1.5"}`}></span>
      </div>

      {/* 🔥 MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 right-0 w-[70%] h-screen bg-black/90 backdrop-blur-lg flex flex-col items-center justify-center gap-8 text-white text-xl"
          >
            {menuItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setOpen(false)}
                className="cursor-pointer"
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
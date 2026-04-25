import { motion } from "framer-motion";

const Stats = () => {
  const stats = [
    {
      label: "Happy Customers",
      value: "10K+",
      desc: "People love our coffee",
      icon: "☕",
    },
    {
      label: "Coffee Cups Daily",
      value: "5K+",
      desc: "Fresh brewed every day",
      icon: "🔥",
    },
    {
      label: "Expert Baristas",
      value: "25+",
      desc: "Skilled coffee makers",
      icon: "👨‍🍳",
    },
    {
      label: "Coffee Varieties",
      value: "50+",
      desc: "Unique blends available",
      icon: "🌿",
    },
  ];

  return (
    <section className="relative py-24 bg-[#0d0a09] overflow-hidden">

      {/* background glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-yellow-500/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-orange-500/10 blur-[140px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-14">
          <p className="text-yellow-400 tracking-widest text-sm">
            — OUR IMPACT —
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Coffee That Creates Experience
          </h2>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center shadow-lg overflow-hidden"
            >

              {/* glow effect on hover */}
              <div className="absolute inset-0 bg-yellow-500/10 opacity-0 hover:opacity-100 transition"></div>

              {/* ICON */}
              <div className="text-4xl mb-4">{item.icon}</div>

              {/* VALUE */}
              <h3 className="text-3xl font-bold text-yellow-400">
                {item.value}
              </h3>

              {/* LABEL */}
              <p className="text-white font-semibold mt-2">
                {item.label}
              </p>

              {/* DESC */}
              <p className="text-gray-400 text-sm mt-1">
                {item.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;
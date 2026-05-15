import { motion } from "framer-motion";
import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="w-full bg-[#f7f6f2] overflow-hidden">
      <div className="mx-auto grid min-h-[90vh] max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >
          <p className="mb-6 text-sm font-semibold uppercase tracking-[4px] text-gray-500">
            All Natural Products
          </p>

          <h1 className="text-5xl font-bold leading-tight text-gray-900 md:text-7xl">
            Fresh and Healthy
            <span className="block font-light text-gray-700">
              Veggies Organic
            </span>

            <span className="block font-light text-gray-500">
              Market
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-8 text-gray-500">
            Organic food is food produced by methods that comply
            with the standards of organic farming.
          </p>

          {/* BUTTON */}
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="mt-10 rounded-xl bg-green-500 px-10 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:bg-green-600"
          >
            Shop Now
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
          className="relative flex items-center justify-center"
        >
          {/* BACKGROUND CIRCLE */}
          <div className="absolute h-[500px] w-[500px] rounded-full bg-green-100 blur-3xl"></div>

          {/* HERO IMAGE */}
          <motion.img
            // animate={{
            //   y: [0, -15, 0],
            // }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            src={heroImage}
            alt="Organic Vegetables"
            className="relative z-10 w-full max-w-2xl object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
import { motion } from "framer-motion";

import promo1 from "../assets/promo1.png";
import promo2 from "../assets/promo2.png";
import promo3 from "../assets/promo3.png";

const promoData = [
  {
    id: 1,
    title: "Everyday Fresh & Clean with Our Products",
    image: promo1,
    bg: "bg-[#f3ead8]",
  },
  {
    id: 2,
    title: "Make your Breakfast Healthy and Easy",
    image: promo2,
    bg: "bg-[#f8e8ec]",
  },
  {
    id: 3,
    title: "The Best Organic Products Online",
    image: promo3,
    bg: "bg-[#e8eef7]",
  },
];

const PromoCards = () => {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2 xl:grid-cols-3">

        {promoData.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            viewport={{
              once: true,
            }}
            whileHover={{
              y: -8,
            }}
            className={`${card.bg} group relative overflow-hidden rounded-3xl p-8 shadow-sm transition-all duration-500 hover:shadow-2xl`}
          >

            {/* CONTENT */}
            <div className="relative z-10 max-w-[240px]">

              <h2 className="text-3xl font-bold leading-tight text-gray-800">
                {card.title}
              </h2>

              {/* BUTTON */}
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="mt-8 rounded-xl bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-green-600 hover:shadow-lg"
              >
                Shop Now →
              </motion.button>
            </div>

            {/* IMAGE */}
            <motion.img
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.4,
              }}
              src={card.image}
              alt={card.title}
              className="absolute bottom-0 right-0 h-[220px] object-contain transition-all duration-500 group-hover:scale-105"
            />

            {/* LIGHT GRADIENT */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>

          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PromoCards;
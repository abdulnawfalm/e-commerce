import {
  Apple,
  Beef,
  Coffee,
  Fish,
  Milk,
  Salad,
  ShoppingBasket,
  Soup,
  GlassWater,
  Croissant,
} from "lucide-react";

import { motion } from "framer-motion";

const categories = [
  {
    id: 1,
    title: "Cake & Milk",
    items: "11 Items",
    icon: Milk,
    bg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    id: 2,
    title: "Organic Kiwi",
    items: "8 Items",
    icon: Apple,
    bg: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    id: 3,
    title: "Peach",
    items: "6 Items",
    icon: ShoppingBasket,
    bg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    id: 4,
    title: "Red Apple",
    items: "10 Items",
    icon: Apple,
    bg: "bg-red-50",
    iconColor: "text-red-500",
  },
  {
    id: 5,
    title: "Snack",
    items: "11 Items",
    icon: Soup,
    bg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
  {
    id: 6,
    title: "Vegetables",
    items: "8 Items",
    icon: Salad,
    bg: "bg-lime-50",
    iconColor: "text-lime-600",
  },
  {
    id: 7,
    title: "Strawberry",
    items: "20 Items",
    icon: Apple,
    bg: "bg-pink-50",
    iconColor: "text-pink-500",
  },
  {
    id: 8,
    title: "Black Plum",
    items: "10 Items",
    icon: Beef,
    bg: "bg-violet-50",
    iconColor: "text-violet-500",
  },
  {
    id: 9,
    title: "Custard Apple",
    items: "12 Items",
    icon: Fish,
    bg: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
  {
    id: 10,
    title: "Coffee & Tea",
    items: "11 Items",
    icon: Coffee,
    bg: "bg-rose-50",
    iconColor: "text-rose-500",
  },
  {
    id: 11,
    title: "Fresh Juice",
    items: "15 Items",
    icon: GlassWater,
    bg: "bg-cyan-50",
    iconColor: "text-cyan-500",
  },
  {
    id: 12,
    title: "Bakery",
    items: "9 Items",
    icon: Croissant,
    bg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
];

const Categories = () => {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">

        {/* TITLE */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-gray-900">
            Featured Categories
          </h2>

          <p className="mt-3 text-gray-500">
            Discover fresh grocery categories
          </p>
        </div>

        {/* CATEGORY GRID */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.id}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                viewport={{
                  once: true,
                }}
                whileHover={{
                  y: -8,
                }}
                className={`${category.bg} group cursor-pointer rounded-3xl border border-gray-100 p-6 shadow-sm transition-all duration-300 hover:shadow-xl`}
              >

                {/* ICON */}
                <div
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md"
                >
                  <Icon
                    className={`${category.iconColor} transition-all duration-300 group-hover:scale-110`}
                    size={32}
                  />
                </div>

                {/* CONTENT */}
                <h3 className="text-lg font-semibold text-gray-800">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {category.items}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
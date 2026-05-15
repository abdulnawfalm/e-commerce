import {
  Heart,
  Bell,
  ShoppingCart,
  User,
} from "lucide-react";

const navItems = [
  "Home",
  "Category",
  "Products",
  "Orders",
];

const Header = () => {
  return (
    <header className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* LEFT LOGO */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white transition duration-300 hover:scale-110">
            E
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              E-Shop
            </h2>

            <p className="text-sm text-gray-500">
              Smart Shopping
            </p>
          </div>
        </div>

        {/* CENTER MENU */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="group relative text-gray-700 font-medium transition duration-300 hover:text-blue-600"
            >
              {item}

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-4">

          <button className="rounded-full p-2 text-gray-700 transition duration-300 hover:bg-pink-100 hover:text-pink-600 hover:scale-110">
            <Heart size={22} />
          </button>

          <button className="rounded-full p-2 text-gray-700 transition duration-300 hover:bg-yellow-100 hover:text-yellow-600 hover:scale-110">
            <Bell size={22} />
          </button>

          <button className="rounded-full p-2 text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-600 hover:scale-110">
            <ShoppingCart size={22} />
          </button>

          <button className="rounded-full p-2 text-gray-700 transition duration-300 hover:bg-blue-100 hover:text-blue-600 hover:scale-110">
            <User size={22} />
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;
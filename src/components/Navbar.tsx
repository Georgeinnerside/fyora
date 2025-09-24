import { useState } from "react";
import { NavData } from "./data/navData";
import { Bell, MessagesSquare, Menu, X } from "lucide-react";

interface NavDataType {
  name: string;
}

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full p-3 flex items-center justify-between bg-white shadow-md relative">
      {/* Logo / Title */}
      <div className="flex items-center gap-4">
        <h1 className="md:hidden text-lg font-bold">Dashboard</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-4 gap-3">
          {NavData.map((nav: NavDataType, idx) => (
            <li
              key={idx}
              className={`cursor-pointer ${
                nav.name === "Human Resources"
                  ? "text-[#3688f3]"
                  : "text-gray-700"
              }`}
            >
              {nav.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Icons */}
      <div className="hidden md:flex text-[#798591] items-center gap-6">
        <Bell className="cursor-pointer" />
        <MessagesSquare className="cursor-pointer" />
        <div className="flex items-center gap-2">
          <img
            src="/assets/avatar.jpg"
            alt="Avatar"
            className="w-5 h-5 rounded-full object-cover"
          />
          <p className="text-[10px] font-semibold whitespace-nowrap">
            Max Smith, London, UK
          </p>
        </div>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Sliding Menu */}
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50
          transform transition-transform duration-300 ease-in-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold">Menu</h2>
          <button onClick={() => setMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <ul className="flex flex-col p-4 space-y-3">
          {NavData.map((nav: NavDataType, idx) => (
            <li
              key={idx}
              className={`cursor-pointer ${
                nav.name === "Human Resources"
                  ? "text-blue-500"
                  : "text-gray-700"
              }`}
              onClick={() => setMenuOpen(false)} // close menu on click
            >
              {nav.name}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-around p-4 text-[#798591] mt-auto border-t">
          <Bell className="cursor-pointer" />
          <MessagesSquare className="cursor-pointer" />
          <div className="flex items-center gap-2">
            <img
              src="/assets/avatar.jpg"
              alt="Avatar"
              className="w-5 h-5 rounded-full object-cover"
            />
            <p className="text-[10px] font-semibold whitespace-nowrap">
              Max Smith, London, UK
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

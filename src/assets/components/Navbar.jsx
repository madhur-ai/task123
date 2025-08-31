import { useState } from "react";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 py-3 shadow-md bg-white">
      {/* Logo + Title */}
      <div className="flex items-center space-x-3">
        <img
          src="https://whatthelogo.com/storage/logos/rajiv-gandhi-proudyogiki-vishwavidyalaya-95752.png"
          alt="RGPV Logo"
          className="h-12 w-auto"
        />
        <h1 className="text-lg font-semibold text-gray-800">
          Training and Placement Cell, RGPV
        </h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden text-base md:flex items-center space-x-6">
        <a href="#about" className="text-gray-1000 hover:text-red-700">
          About Us
        </a>
        <a href="#success" className="text-gray-1000 hover:text-red-700">
          Success Stories
        </a>
        <a href="#recruiters" className="text-gray-1000 hover:text-red-700">
          Recruiters
        </a>
        <a href="#contact" className="text-gray-1000 hover:text-red-700">
          Contact Us
        </a>
        <button className="bg-red-800 text-white px-5 py-2 w-30 rounded-md hover:bg-red-700 transition">
          Login
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl text-black"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✖" : "☰"}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
      <div className="absolute top-20 left-0 w-full bg-white shadow-md rounded-b-lg flex flex-col items-start px-6 py-4 space-y-4 md:hidden z-50">
          <a
            href="#about"
            className="text-gray-800 hover:text-red-700"
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </a>
          <a
            href="#success"
            className="text-gray-800 hover:text-red-700"
            onClick={() => setMenuOpen(false)}
          >
            Success Stories
          </a>
          <a
            href="#recruiters"
            className="text-gray-800 hover:text-red-700"
            onClick={() => setMenuOpen(false)}
          >
            Recruiters
          </a>
          <a
            href="#contact"
            className="text-gray-800 hover:text-red-700"
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </a>
          <button className="bg-red-800 text-white  px-5 py-2 rounded-3xl hover:bg-red-700 transition w-full">
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

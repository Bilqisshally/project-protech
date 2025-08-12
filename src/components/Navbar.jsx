import { useState } from "react";
import logo from "../assets/logonav.png"; // sesuaikan path

const Navbar = () => {
  const [show, setShow] = useState(false);

  const handleClick = () => {
    setShow(!show);
    console.log("show");
  };

  return (
    <div className="navbar fixed top-0 left-0 w-full transition-all py-4 bg-white shadow-lg z-50">
      <div className="container mx-auto px-4">
        <div className="navbar-box flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="ProTech Logo"
              className="w-8 h-8 object-contain"
            />
            <h1 className="sm:text-2xl text-xl font-bold text-gray-800">
              ProTech.id
            </h1>
          </div>

          {/* Menu Desktop */}
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <a href="#" className="font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                Beranda
              </a>
            </li>
            <li>
              <a href="#" className="font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                Tentang Kami
              </a>
            </li>
            <li>
              <a href="#" className="font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                Layanan
              </a>
            </li>
            <li>
              <a href="#" className="font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                Kontak
              </a>
            </li>
            <li>
              <a href="#" className="bg-sky-400 px-5 py-2 rounded-full text-white font-bold hover:bg-sky-500 transition-all">
                Social Media
              </a>
            </li>
          </ul>

          {/* Tombol Mobile */}
          <button
            className="md:hidden flex flex-col gap-1 p-2"
            onClick={handleClick}
          >
            <span className="block w-6 h-0.5 bg-gray-700"></span>
            <span className="block w-6 h-0.5 bg-gray-700"></span>
            <span className="block w-6 h-0.5 bg-gray-700"></span>
          </button>
        </div>

        {/* Menu Mobile */}
        {show && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <ul className="flex flex-col gap-4">
              <li>
                <a href="#" className="block font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#" className="block font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a  href="#" className="block font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#" className="block font-medium opacity-75 hover:opacity-100 transition-all text-gray-700">
                  Kontak
                </a>
              </li>
              <li>
                <a href="#" className="inline-block bg-sky-400 px-5 py-2 rounded-full text-white font-bold hover:bg-sky-500 transition-all">
                  Social Media
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

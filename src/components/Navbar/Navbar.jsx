import React, { useState } from "react";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import DarkMode from "./DarkMode";

const MenuLinks = [
  { id: 1, name: "Home", link: "/#" },
  { id: 2, name: "Shop", link: "/#shop" },
  { id: 3, name: "About", link: "/#about" },
  { id: 4, name: "Blogs", link: "/#blog" },
];

const DropdownLinks = [
  { id: 1, name: "Trending Products", link: "/#" },
  { id: 2, name: "Best Selling", link: "/#" },
  { id: 3, name: "Top Rated", link: "/#" },
];

const Navbar = ({ handleOrderPopup }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 relative">
      {/* NAVBAR */}
      <div>
        <div className="container-custom flex justify-between items-center py-3">
          {/* LOGO + DESKTOP MENU */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl"
            >
              Eshop
            </a>

            {/* Desktop Menu */}
            <div className="hidden sm:block">
              <ul className="flex items-center gap-4">
                {MenuLinks.map((data) => (
                  <li key={data.id}>
                    <a
                      href={data.link}
                      className="inline-block px-4 font-semibold text-gray-500 hover:text-black dark:text-gray-200 dark:hover:text-gray-400"
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
                {/* dropdown  */}
                <li className="relative cursor-pointer group">
                  <a
                    href="#"
                    className="flex items-center gap-2 font-semibold text-gray-500 dark:text-gray-200 dark:hover:text-gray-400 py-2"
                  >
                    Quick Links
                    <span>
                      <FaCaretDown className="group-hover:rotate-180 duration-300" />
                    </span>
                  </a>
                  <div className="absolute z-9999 hidden group-hover:block w-50 rounded-md bg-white shadow-md dark:bg-gray-900 p-2  dark:text-white">
                    <ul className="space-y-2">
                      {DropdownLinks.map((data, index) => (
                        <li key={index}>
                          <a
                            href={data.link}
                            className="text-gray-500 hover:text-black dark:text-gray-200 dark:hover:text-white duration-200 p-2 inline-block rounded-sm w-full hover:bg-primary/20 dark:hover:bg-primary/60 font-semibold"
                          >
                            {data.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">
            {/* SEARCH (desktop only) */}
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search"
                className="search-bar pt-2"
              />
              <IoMdSearch className="text-xl text-gray-600 group-hover:text-primary dark:text-gray-400 absolute top-1/2 -translate-y-1/2 right-3 cursor-pointer duration-100" />
            </div>

            {/* CART */}
            <button className="relative p-3" onClick={handleOrderPopup}>
              <FaCartShopping className="text-xl text-gray-600 dark:text-gray-400 hover:scale-115 transition duration-100 cursor-pointer" />
              <div className="w-4 h-4 bg-red-500 text-white rounded-full absolute top-1 right-1 flex items-center justify-center text-xs">
                4
              </div>
            </button>

            {/* DARK MODE */}
            <DarkMode />

            {/* HAMBURGER (mobile only) */}
            <div className="sm:hidden">
              {isOpen ? (
                <HiX
                  className="text-3xl cursor-pointer text-gray-400 hover:scale-115 transition duration-100"
                  onClick={() => setIsOpen(false)}
                />
              ) : (
                <HiMenuAlt3
                  className="text-3xl cursor-pointer text-gray-400 hover:scale-115 transition duration-100"
                  onClick={() => setIsOpen(true)}
                />
              )}
            </div>
          </div>
        </div>

        <hr className="max-w-7xl mx-auto px-10 border-gray-200 dark:border-gray-800" />
      </div>

      {/*  MOBILE MENU */}
      {isOpen && (
        <div className="sm:hidden absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-md z-50 transition-all duration-300">
          <ul className="flex flex-col items-center gap-6 py-6">
            {MenuLinks.map((data) => (
              <li key={data.id}>
                <a
                  href={data.link}
                  className="text-lg font-semibold text-gray-700 dark:text-gray-200 hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  {data.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;

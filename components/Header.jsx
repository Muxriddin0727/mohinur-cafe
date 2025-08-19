"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const Header = () => {
  const [navActive, setNavActive] = useState(false);
  const [searchActive, setSearchActive] = useState(false);

  const toggleNav = () => setNavActive(!navActive);
  const openSearch = () => setSearchActive(true);
  const closeSearch = () => setSearchActive(false);

  return (
    <header
      className="
        fixed top-0 left-0 right-0 z-50
        bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200
        dark:bg-gray-900/80 dark:border-gray-800
      "
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
      <Link
  href="/"
  className="text-4xl text-sunset"
  style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}
>
  MOHINUR
</Link>

        {/* desktop nav */}
        <nav className="hidden md:flex space-x-6">
          {[
            ["#home", "Bosh Sahifa"],
            ["#dishes", "To'rtlar"],
            ["#about", "Biz haqimizda"],
            ["#menu", "Menu"],
            ["#review", "Mijozlar fikri"],
            ["#order", "Buyurtma"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="
                text-lg font-medium px-3 py-2 rounded-lg transition
                text-gray-700 hover:text-white hover:bg-jellyBeanBlue
                dark:text-gray-300 dark:hover:text-white dark:hover:bg-jellyBeanBlue
              "
            >
              {label}
            </a>
          ))}
        </nav>

        {/* right controls */}
        <div className="flex items-center gap-3">
         

  

          {/* theme toggle */}
          <ThemeToggle />

          {/* mobile menu button */}
          <button
            onClick={toggleNav}
            aria-label="Toggle menu"
            className="
              md:hidden text-2xl transition-colors
              text-sunset hover:text-jellyBeanBlue
            "
          >
            <i className="fas fa-bars" />
          </button>
        </div>
      </div>

      {/* mobile nav */}
      {navActive && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800">
          <nav className="flex flex-col space-y-2 px-6 py-4 bg-white dark:bg-gray-900">
            {[
              ["#home", "Home"],
              ["#dishes", "To'rtlar"],
              ["#about", "About"],
              ["#menu", "Menu"],
              ["#review", "Mijozlar fikri"],
              ["#order", "Bururtma"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setNavActive(false)}
                className="
                  text-lg font-medium px-3 py-2 rounded-lg transition
                  text-gray-700 hover:text-white hover:bg-jellyBeanBlue
                  dark:text-gray-300 dark:hover:text-white dark:hover:bg-jellyBeanBlue
                "
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
      {/* search panel */}
     
    </header>
  );
};

export default Header;
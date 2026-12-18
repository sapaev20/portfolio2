
import React from "react";
import { FiArrowUp } from "react-icons/fi";

function Footer() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const links = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#060d18]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-8 py-6 md:flex-row">

        {/* LOGO */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-white"
        >
          <span className="text-2xl font-bold text-purple-500">
            {"</>"}
          </span>

          <span className="text-base font-bold">
            Ibrohim.dev
          </span>
        </button>

        {/* COPYRIGHT */}
        <p className="text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Ibrohim.dev. All rights reserved.
        </p>

        {/* NAVIGATION */}
        <nav className="flex flex-wrap items-center justify-center gap-5">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-xs text-gray-400 transition hover:text-purple-400"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* BACK TO TOP */}
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:-translate-y-1 hover:bg-purple-500"
        >
          <FiArrowUp size={20} />
        </button>

      </div>
    </footer>
  );
}

export default Footer;

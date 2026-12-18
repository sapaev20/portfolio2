import React from "react";
import { FiMoon } from "react-icons/fi";

function Navbar() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  return (
    <div className="w-full h-16 px-8 flex items-center justify-between border border-white/10 rounded-xl bg-[#080b14]/90 backdrop-blur-md">

      <div className="flex items-center gap-2">
        <span className="text-purple-500 text-2xl font-bold">&lt;/&gt;</span>

        <h1 className="text-white text-xl font-bold">Ibrohim.dev</h1>
      </div>


      <span className="flex items-center gap-8">
        <button onClick={() => scrollToSection("home")} className="text-white transition-transform duration-300 hover:scale-105 hover:text-purple-400">
          Home
        </button>
        <button onClick={() => scrollToSection("about")} className="text-white transition-transform duration-300 hover:scale-105 hover:text-purple-400">
          About
        </button>
        <button onClick={() => scrollToSection("skills")} className="text-white transition-transform duration-300 hover:scale-105 hover:text-purple-400">
          Skills
        </button>
        <button onClick={() => scrollToSection("projects")} className="text-white transition-transform duration-300 hover:scale-105 hover:text-purple-400">
          Projects
        </button>
        <button onClick={() => scrollToSection("services")} className="text-white transition-transform duration-300 hover:scale-105 hover:text-purple-400">
          Services
        </button>
        <button onClick={() => scrollToSection("contact")} className="text-white transition-transform duration-300 hover:scale-105 hover:text-purple-400">
          Contact
        </button>
      </span>


      <div className="flex items-center gap-4">
        <button className="p-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-transform duration-300 hover:scale-120 ">
          <FiMoon size={20} />
        </button>

        <button button onClick={() => scrollToSection("contact")} className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-500 transition-transform duratio-300 hover:scale-105">
          Contact Me
        </button>
      </div>
    </div>
  );
}

export default Navbar;
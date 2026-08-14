import React from "react";
import { FaGithub, FaTelegramPlane } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

function Hero() {
  return (
    <section className="relative min-h-[600px] overflow-hidden bg-gradient-to-br from-[#050812] via-[#080b18] to-[#0b1024]">    
      <div className="flex flex-col items-start justify-center ml-30">
        <div className=" rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80">
          👋 Hi, I'm
        </div>

        <h1 className="text-6xl font-bold leading-tight text-white">Ibrohim</h1>

        <h2 className="text-5xl font-bold leading-tight text-purple-500">
          Frontend Developer
        </h2>

        <p className="mt-5 max-w-xl text-lg leading-8 text-gray-400">
          I build modern, responsive and user-friendly
          <br />
          websites and web applications.
        </p>

        <div className="mt-7 flex items-center gap-4">
          <button className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white transition hover:bg-purple-500">
            View My Work
            <span>→</span>
          </button>

          <button className="flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10">
            ↓ Download CV
          </button>
        </div>

        <div className="mt-7 flex items-center gap-3">
          {/* GitHub */}
          <a
            href="https://github.com/sapaev20"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
          >
            <FaGithub size={19} />
          </a>

          {/* Telegram */}
          <a
            href="https://t.me/iblohim"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
          >
            <FaTelegramPlane size={19} />
          </a>

          {/* Email */}
          <a
            href="mailto:ibrohimsapaev20@gmail.com"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
          >
            <FiMail size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

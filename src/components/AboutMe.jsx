import React from "react";
import { FiBriefcase, FiMail, FiMapPin, FiUser } from "react-icons/fi";
import Section from "./Section";

function AboutMe() {
  return (
    <Section >
      <div className="mx-auto w-full max-w-7xl px-8 py-8">
        <p className="flex items-center gap-2 text-sm font-medium text-purple-400">
          <span>•</span>
          About Me
        </p>

        <div className="mt-2 grid grid-cols-[1fr_1.2fr] gap-12">
          {/* CHAP taraf */}
          <div>
            <h3 className="text-3xl font-bold text-white">Who am I?</h3>

            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
              I'm Ibrohim, a passionate Frontend Developer focused on building
              modern, responsive, and user-friendly web experiences. I enjoy
              turning ideas into clean and functional interfaces using modern
              web technologies. I'm constantly learning, improving my skills,
              and exploring new ways to create better digital experiences.
            </p>
          </div>

          {/* O'NG taraf */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white">
                <FiUser />
              </div>

              <div>
                <p className="text-xs text-gray-400">Name:</p>
                <p className="mt-1 text-sm text-white">Ibrohim</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white">
                <FiMapPin />
              </div>

              <div>
                <p className="text-xs text-gray-400">Location:</p>
                <p className="mt-1 text-sm text-white">Uzbekistan, Khorezm</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white">
                <FiMail />
              </div>

              <div>
                <p className="text-xs text-gray-400">Email:</p>
                <a
                  href="mailto:ibrohimsapaev20@gmail.com"
                  className="mt-1 block text-sm text-white"
                >
                  ibrohimsapaev20@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white">
                <FiBriefcase />
              </div>

              <div>
                <p className="text-xs text-gray-400">Availability:</p>
                <p className="mt-1 text-sm text-green-400">
                  Available for work
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default AboutMe;

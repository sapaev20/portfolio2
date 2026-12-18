import React from "react";
import Section from "./Section";
import { FiCode, FiLayout, FiMonitor, FiSmartphone } from "react-icons/fi";
import { FaRocket } from "react-icons/fa";

function Services() {
  return (
    <Section id="services"> 
      <div className="mx-auto w-full max-w-7xl px-8 py-12">
        <p className="text-sm font-medium text-purple-400 mb-4">
          • My Services
        </p>

        <div className="grid grid-cols-4 gap-4 ">
          {/* 1 */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-purple-500/40 hover:bg-white/10 transition-transform duration-300 hover:scale-105">
            <div>
              <FaRocket className="text-purple-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mt-2">Landing Page</h3>
            <p className=" mt-1 max-w-2xl text-sm leading-6 text-gray-400">
              High-converting landing pages that brings more customers.
            </p>
          </div>
          {/* 2 */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-purple-500/40 hover:bg-white/10 transition-transform duration-300 hover:scale-105">
            <div>
              <FiMonitor className="text-purple-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mt-2">Business Websites </h3>
            <p className=" mt-1 max-w-2xl text-sm leading-6 text-gray-400">
              Professional websites for your business to grow online.
            </p>
          </div>
          {/* 3 */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-purple-500/40 hover:bg-white/10 transition-transform duration-300 hover:scale-105">
            <div>
              <FiCode className="text-purple-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mt-2">Web Applications</h3>
            <p className=" mt-1 max-w-2xl text-sm leading-6 text-gray-400">
              Custom web applications with modern technologies.
            </p>
          </div>
          {/* 4 */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-purple-500/40 hover:bg-white/10 transition-transform duration-300 hover:scale-105">
            <div>
              <FiSmartphone className="text-purple-500" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mt-2">Responsive Design </h3>
            <p className=" mt-1 max-w-2xl text-sm leading-6 text-gray-400">
              Fully responsive designs that work on all devices.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Services;

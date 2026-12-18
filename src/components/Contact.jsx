
import React from "react";
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiUser,
} from "react-icons/fi";
import Section from "./Section";
import { BsTelegram } from "react-icons/bs";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent("Portfolio Contact");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:ibrohimsapaev20@gmail.com?subject=${subject}&body=${body}`;

    form.reset();
  };

  return (
    <Section id="contact">
      <div className="mx-auto w-full max-w-7xl px-8 py-10">
        <p className="text-sm font-medium text-purple-400">
          • Let's Work Together
        </p>

        <div className="mt-3 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">

          {/* CHAP TARAF */}
          <div>
            <h3 className="text-3xl font-bold text-white">
              Contact Me
            </h3>

            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
              Have a project in mind? Let's talk and build
              something great together.
            </p>

            {/* EMAIL */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white">
                <FiMail size={19} />
              </div>

              <a
                href="mailto:ibrohimsapaev20@gmail.com"
                className="text-sm text-white transition hover:text-purple-400"
              >
                ibrohimsapaev20@gmail.com
              </a>
            </div>

            {/* TELEGRAM */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white">
                <BsTelegram size={19} />
              </div>

              <a
                href="https://t.me/ibrohim_sapaev"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white transition hover:text-purple-400"
              >
                @ibrohim_sapaev
              </a>
            </div>

            {/* LOCATION */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white">
                <FiMapPin size={19} />
              </div>

              <p className="text-sm text-white">
                Uzbekistan, Khorezm
              </p>
            </div>
          </div>

          {/* O'NG TARAF - CONTACT FORM */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
          >
            {/* NAME VA EMAIL */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full rounded-lg border border-white/10 bg-[#0c1422] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full rounded-lg border border-white/10 bg-[#0c1422] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500"
              />
            </div>

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              className="w-full resize-y rounded-lg border border-white/10 bg-[#0c1422] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-purple-500"
            />

            {/* SEND BUTTON */}
            <button
              type="submit"
              className="flex w-fit items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-violet-600 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-purple-900/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-600/30"
            >
              <FiSend size={16} />
              Send Message
              <FiSend size={14} />
            </button>
          </form>

        </div>
      </div>
    </Section>
  );
}

export default Contact;

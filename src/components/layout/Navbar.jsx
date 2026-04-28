"use client";

import { useEffect } from "react";

export default function Navbar() {
  // smooth scroll (basic version)
  useEffect(() => {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;

        const el = document.querySelector(id);
        if (!el) return;

        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 mix-blend-difference">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 h-[68px] flex items-center justify-between text-white">
        {/* LOGO */}
        <a href="#top" className="flex items-center gap-2.5">
          <span className="h-7 w-7 rounded-full border border-white grid place-items-center font-bold text-[12px]">
            P
          </span>
          <span className="font-bold text-[16px] tracking-tight">
            Palera <span className="italic opacity-80">Design</span>
          </span>
        </a>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8 text-[13px]">
          <a href="#work" className="hover:opacity-70">
            Work
          </a>
          <a href="#features" className="hover:opacity-70">
            Studio
          </a>
          <a href="#offer" className="hover:opacity-70">
            Trial
          </a>
          <a href="#faq" className="hover:opacity-70">
            FAQ
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#offer"
          className="hidden md:flex items-center gap-2 text-[12px] uppercase tracking-widest"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500"></span>
          Start ₹799 →
        </a>

        {/* MOBILE CTA */}
        <a
          href="#offer"
          className="md:hidden text-[12px] uppercase tracking-widest"
        >
          ₹799 →
        </a>
      </div>
    </header>
  );
}

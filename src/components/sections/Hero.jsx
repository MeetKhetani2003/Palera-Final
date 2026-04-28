"use client";

import { useEffect } from "react";
import { initReveal } from "@/lib/animations";

export default function Hero() {
  useEffect(() => {
    initReveal();
  }, []);

  return (
    <section className="section pt-[18vh] relative">
      <div className="max-w-[1500px] mx-auto px-6">
        <h1 className="h-mega text-[12vw]">
          <span className="block stagger">Your clinic deserves</span>
          <span className="block stagger">
            a <span className="italic text-clay-500">brilliant</span> online
          </span>
          <span className="block stagger">presence — made without you.</span>
        </h1>

        <button className="btn-cta btn-cta--clay mt-10">
          Start ₹799 trial →
        </button>
      </div>
    </section>
  );
}

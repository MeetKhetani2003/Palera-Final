"use client";

export default function Footer() {
  return (
    <footer className="py-16 bg-cream">
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* LEFT */}
          <div className="col-span-12 md:col-span-6">
            <div className="text-[14vw] md:text-[8vw] lg:text-[120px] font-bold leading-none">
              Palera<span className="text-clay-500">.</span>
            </div>

            <p className="mt-6 max-w-[44ch] text-[14px] leading-[1.6] text-black/70">
              A studio for doctors. Made in India, for Indian healthcare. We
              design, you post, you grow.
            </p>
          </div>

          {/* STUDIO */}
          <div className="col-span-6 md:col-span-2">
            <div className="uppercase text-[11px] tracking-widest opacity-60">
              Studio
            </div>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li>
                <a href="#work" className="hover:underline">
                  Work
                </a>
              </li>
              <li>
                <a href="#features" className="hover:underline">
                  What we do
                </a>
              </li>
              <li>
                <a href="#offer" className="hover:underline">
                  Trial
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-span-6 md:col-span-2">
            <div className="uppercase text-[11px] tracking-widest opacity-60">
              Contact
            </div>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li>
                <a href="#" className="hover:underline">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Email
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Phone
                </a>
              </li>
            </ul>
          </div>

          {/* LEGAL */}
          <div className="col-span-12 md:col-span-2">
            <div className="uppercase text-[11px] tracking-widest opacity-60">
              Legal
            </div>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li>
                <a href="#" className="hover:underline">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Refund
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-16 pt-6 border-t border-black/15 flex flex-col sm:flex-row justify-between gap-3 text-[11px] uppercase tracking-widest opacity-60">
          <div>© 2026 — Palera Design Studio</div>
          <div>Made in India · for Indian doctors</div>
        </div>
      </div>
    </footer>
  );
}

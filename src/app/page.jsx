"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, Play, CheckCircle2, Plus, X, Check } from "lucide-react";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
const specialties = [
  "450+ Dentistry",
  "220+ Dermatology",
  "180+ Gynecology",
  "160+ Physicians",
  "140+ Pediatrics",
  "130+ Orthopedics",
  "110+ Cardiology",
  "100+ Ophthalmology",
  "90+ Ayurveda",
  "80+ ENT",
  "70+ Neurology",
  "65+ Physiotherapy",
  "55+ Nutrition",
  "50+ Homeopathy",
  "45+ Oncology",
  "35+ Nephrology",
  "30+ Radiology",
  "25+ Pathology",
  "20+ Spine",
];
export default function PaleraLanding() {
  const [timeLeft, setTimeLeft] = useState("10:00");
  const [activeSpec, setActiveSpec] = useState("dent");
  const [showModal, setShowModal] = useState(false);
  const [checkedItems, setCheckedItems] = React.useState({});
  const [galleryTiles, setGalleryTiles] = useState([]);

  // Testimonials state
  const [tIndex, setTIndex] = useState(0);
  const [tFade, setTFade] = useState(true);

  // FAQ state
  const [openFaq, setOpenFaq] = useState(null);
  const marqueeRef = useRef(null);
  const videoRef = useRef(null);
  const toggleCheck = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  const compRows = [
    ["Healthcare specialization", "no", "partial", "yes"],
    ["Daily posting schedule", "no", "partial", "yes"],
    ["Festival coverage", "no", "partial", "yes"],
    ["Custom clinic branding", "partial", "yes", "yes"],
    ["Dedicated team", "no", "partial", "yes"],
    ["7-day money-back", "no", "no", "yes"],
    ["Affordable pricing", "partial", "no", "yes"],
    ["2,000+ doctor network", "no", "no", "yes"],
  ];

  const specs = [
    { id: "dent", label: "Dentistry" },
    { id: "derm", label: "Dermatology" },
    { id: "gyn", label: "Gynecology" },
    { id: "ped", label: "Pediatrics" },
    { id: "card", label: "Cardiology" },
    { id: "orth", label: "Orthopedics" },
    { id: "ent", label: "ENT" },
  ];

  const testimonials = [
    {
      q: "Within 6 weeks our Instagram inquiries doubled. The festival posts feel personal — patients message us thanking us for them.",
      n: "Dr. Ananya Sharma",
      s: "Dermatologist",
      c: "Bengaluru",
    },
    {
      q: "I used to chase freelancers every Friday. Palera just shows up — daily, on-brand, on-time. That alone is worth it.",
      n: "Dr. Ramesh Iyer",
      s: "Cardiologist",
      c: "Chennai",
    },
    {
      q: "The reels they make for us actually rank. We saw a 14× spike on a World Menstrual Hygiene Day reel. Real impact.",
      n: "Dr. Pooja Mehta",
      s: "Gynecologist",
      c: "Mumbai",
    },
    {
      q: "I almost cancelled before the trial ended. By week 3, the bookings spoke. Stayed on the yearly plan ever since.",
      n: "Dr. Faisal Khan",
      s: "Orthopedist",
      c: "Hyderabad",
    },
    {
      q: "Their team understands medical sensitivity. Nothing tone-deaf, nothing salesy. Patients trust the content.",
      n: "Dr. Aarti Deshpande",
      s: "Pediatrician",
      c: "Pune",
    },
    {
      q: "Onboarding took five minutes. The consistency since has been the best marketing investment my clinic has made.",
      n: "Dr. Vivek Bansal",
      s: "Dentist",
      c: "Delhi",
    },
    {
      q: "The custom branding is seamless — every post looks like my clinic made it. Followers grew 5× in 3 months.",
      n: "Dr. Reema Joshi",
      s: "ENT",
      c: "Ahmedabad",
    },
  ];

  const faqs = [
    [
      "What exactly do I get in the ₹799 trial pack?",
      "30 professionally designed image creatives + 3 high-performance reels — all customized with your clinic branding, delivered over 30 days.",
    ],
    [
      "Do I need to create any content myself?",
      "No. Our team handles design, branding, festival coverage, awareness days. You just post.",
    ],
    [
      "Will the content include my clinic's name and branding?",
      "Yes. Every creative is fully customized with your clinic name, logo, doctor photo, contact details, and brand colors.",
    ],
    [
      "Do I need to post the content myself?",
      "Yes. We deliver ready-to-post content via WhatsApp / Google Drive. Posting takes less than 2 minutes a day.",
    ],
    [
      "What if I'm not happy with the designs?",
      "Revisions are included. If you're still not satisfied, we offer a 7-day money-back guarantee — no questions asked.",
    ],
    [
      "Will this help me get more patients?",
      "Our content improves visibility, builds trust, and increases engagement — which leads to more patient inquiries over time.",
    ],
    [
      "Do you work with my medical specialty?",
      "Yes. We serve all major specialties — dentistry, dermatology, gynecology, cardiology, pediatrics, orthopedics, ENT, and 20+ more.",
    ],
    [
      "How quickly can we start?",
      "Immediately. Once you complete payment, our team contacts you within 2 hours and onboarding takes 5 minutes.",
    ],
    [
      "Is there any long-term contract or hidden charges?",
      "No long-term contract. No hidden fees.",
    ],
    [
      "Can I upgrade my plan later?",
      "Yes. You can upgrade to any yearly plan anytime.",
    ],
    [
      "How will I receive the content?",
      "All content is shared digitally via WhatsApp or Google Drive.",
    ],
    [
      "Do reels include voice-over or just visuals?",
      "Reels come with engaging visuals and trending background music. Voice-overs can be added on request.",
    ],
    [
      "Is this suitable for a brand-new clinic?",
      "Absolutely. New clinics benefit the most because we help build a professional online presence from day one.",
    ],
    [
      "Why should I choose Palera Design over other agencies?",
      "Because we only do healthcare. We've helped 2,000+ doctors. We understand medical audience psychology.",
    ],
  ];

  // Gallery builder
  useEffect(() => {
    const spec = specs.find((s) => s.id === activeSpec);
    if (!spec) return;
    const tiles = [
      {
        kind: "image",
        label: "Hero post",
        meta: "01 · Educational",
        tone: "duo-cream",
      },
      {
        kind: "reel",
        label: "Trend reel",
        meta: "02 · Trend-based",
        tone: "duo-clay",
      },
      {
        kind: "image",
        label: "Festival",
        meta: "03 · Diwali",
        tone: "duo-cream",
      },
      {
        kind: "image",
        label: "Awareness",
        meta: "04 · World Heart",
        tone: "duo-ink",
      },
      {
        kind: "reel",
        label: "Promo reel",
        meta: "05 · Promotional",
        tone: "duo-clay",
      },
      {
        kind: "image",
        label: "Patient FAQ",
        meta: "06 · Trust",
        tone: "duo-cream",
      },
      {
        kind: "image",
        label: "Doctor card",
        meta: "07 · About",
        tone: "duo-ink",
      },
    ];
    setGalleryTiles(tiles.map((t) => ({ ...t, specLabel: spec.label })));
  }, [activeSpec]);

  // Testimonial auto-rotate
  useEffect(() => {
    const auto = setInterval(
      () => setTIndex((i) => (i + 1) % testimonials.length),
      6000,
    );
    return () => clearInterval(auto);
  }, [testimonials.length]);
  // Countdown Logic
  useEffect(() => {
    let seconds = 600;
    const timer = setInterval(() => {
      seconds--;
      if (seconds <= 0) clearInterval(timer);
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      setTimeLeft(
        `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`,
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Animations & Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // GSAP Reveals
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
      });
    });

    // Clip Reveal
    const clips = document.querySelectorAll(".clip-reveal");
    clips.forEach((el) => {
      gsap.to(el, {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.2,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
      });
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    // Calculate the total width of one set of items
    const trackWidth = marquee.scrollWidth / 2;

    gsap.to(marquee, {
      x: -trackWidth,
      duration: 1000, // Increase this number to slow it down (higher = slower)
      ease: "none",
      repeat: -1,
    });
  }, []);
  const specialties = [
    { id: "dent", label: "Dentistry" },
    { id: "derm", label: "Dermatology" },
    { id: "gyn", label: "Gynecology" },
    { id: "card", label: "Cardiology" },
  ];

  return (
    <div className="grain min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-ink mix-blend-difference">
        <div className="max-w-[1500px] mx-auto px-6 h-[68px] flex items-center justify-between text-cream">
          <div className="font-display font-bold text-2xl uppercase tracking-tighter">
            <Image
              src="/Palera-logox.png"
              alt="Palera Logo"
              width={100}
              height={40}
            />
          </div>
          <div className="text-right font-mono text-[10px] tracking-widest uppercase leading-tight">
            India's #1 <br />
            <span className="opacity-60">Healthcare Design Agency</span>
          </div>
        </div>
      </header>

      <main className="pt-[14vh]">
        {/* Hero Section */}
        <section className="max-w-[1500px] mx-auto px-6 sm:px-10">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest opacity-60">
            <span className="h-1.5 w-1.5 rounded-full bg-clay-500 animate-pulse" />
            <div>
              <span>Trusted by 2,000+</span>
              <br />
              <span>doctors across India</span>
            </div>
          </div>

          <h1 className="mt-5 font-display font-bold text-[10vw] lg:text-[140px] leading-[1.2] tracking-tighter">
            Tension-Free <br />
            Designing Solutions <br />
            for
            <span className="font-serif-custom italic ml-4 font-normal text-clay-500">
              Doctors Clinics & Hospitals.
            </span>
          </h1>

          <div className="mt-16 grid grid-cols-12 gap-8 items-start">
            <div className="col-span-12 md:col-span-4 reveal">
              <div className="font-mono text-xs uppercase opacity-40">
                The Brief
              </div>

              <p className="mt-4 text-[16px] leading-[1.55] text-ink/85 max-w-[36ch]">
                30 professional creatives + 3 high-performance reels, designed
                exclusively for doctors. Trial for{" "}
                <span className="mt-4 text-[16px] leading-[1.55] text-ink/85 max-w-[36ch] font-display font-bold text-2xl text-clay-500">
                  ₹799
                </span>
                .
              </p>
              <button className="mt-8 group flex items-center gap-4 bg-clay-500 text-cream px-8 py-5 rounded-full font-display font-bold hover:bg-ink transition-colors duration-300">
                Start ₹799 trial <ArrowRight size={20} />
              </button>

              <div className="mt-10 grid grid-cols-3 gap-2 font-mono text-[10px] uppercase opacity-50">
                <div>7-day refund</div>
                <div>No contract</div>
                <div>Instant start</div>
              </div>
            </div>

            {/* Video Section */}
            <div className="col-span-12 md:col-span-8 relative aspect-[16/10] rounded-3xl overflow-hidden clip-reveal bg-ink">
              <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/mobileview.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setShowModal(true)}
                  className="h-24 w-24 rounded-full bg-cream text-ink flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <Play fill="currentColor" size={28} />
                </button>
              </div>
              <div className="absolute bottom-6 left-6 text-cream font-display font-bold text-2xl">
                Field notes{" "}
                <span className="font-serif-custom italic opacity-60 text-xl block">
                  from a content studio.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee Section */}
        <section className="mt-32 border-y border-ink/10 py-6 overflow-hidden">
          <div
            ref={marqueeRef}
            className="marquee-track font-display font-bold text-4xl sm:text-6xl flex gap-12 opacity-20"
            style={{ whiteSpace: "nowrap" }}
          >
            {[
              "450+ Dentistry",
              "220+ Dermatology",
              "180+ Gynecology",
              "160+ Physicians",
              "140+ Pediatrics",
              "130+ Orthopedics",
              "110+ Cardiology",
              "100+ Ophthalmology",
              "90+ Ayurveda",
              "80+ ENT",
              "70+ Neurology",
              "65+ Physiotherapy",
              "55+ Nutrition",
              "50+ Homeopathy",
              "45+ Oncology",
              "35+ Nephrology",
              "30+ Radiology",
              "25+ Pathology",
              "20+ Spine",
            ].map((city) => (
              <span key={city} className="flex gap-12 items-center">
                {city} <span className="text-clay-500 text-2xl">•</span>
              </span>
            ))}
            {/* Duplicate for infinite loop */}
            {[
              "450+ Dentistry",
              "220+ Dermatology",
              "180+ Gynecology",
              "160+ Physicians",
              "140+ Pediatrics",
              "130+ Orthopedics",
              "110+ Cardiology",
              "100+ Ophthalmology",
              "90+ Ayurveda",
              "80+ ENT",
              "70+ Neurology",
              "65+ Physiotherapy",
              "55+ Nutrition",
              "50+ Homeopathy",
              "45+ Oncology",
              "35+ Nephrology",
              "30+ Radiology",
              "25+ Pathology",
              "20+ Spine",
            ].map((city) => (
              <span key={`${city}-2`} className="flex gap-12 items-center">
                {city} <span className="text-clay-500 text-2xl">•</span>
              </span>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-6 md:col-span-10 reveal">
                <div
                  className="rule on"
                  style={{
                    background: "rgba(10, 10, 10, 0.18)",
                    height: "1px",
                  }}
                ></div>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-12 gap-y-12 sm:gap-y-16 gap-x-6">
              <div className="col-span-6 md:col-span-6 lg:col-span-5 reveal">
                <div className="label opacity-60">— 01 —</div>
                <div className="mt-3 h-mega h-mega text-[10vw] md:text-[14vw] lg:text-[200px] leading-[.78] text-ink">
                  <span
                    className="num font-bold"
                    data-target="2000"
                    data-suffix="+"
                  >
                    2000+
                  </span>
                </div>
                <div className="mt-4 text-[13px] mono tracking-[0.22em] uppercase opacity-70">
                  Happy doctors
                </div>
              </div>

              <div className="col-span-6 md:col-span-6 lg:col-span-7 reveal md:translate-y-10">
                <div className="label opacity-60">— 02 —</div>
                <div className="mt-3 h-mega text-[9vw] md:text-[12vw] lg:text-[180px] leading-[.78] text-clay-500">
                  <span
                    className="num font-bold h-mega"
                    data-target="500000"
                    data-suffix="+"
                    data-format="lakh"
                  >
                    500000+
                  </span>
                </div>
                <div className="mt-4 text-[13px] mono tracking-[0.22em] uppercase opacity-70">
                  Creatives delivered
                </div>
              </div>

              <div className="col-span-6 md:col-span-7 lg:col-span-7 reveal">
                <div className="label opacity-60">— 03 —</div>
                <div className="mt-3 h-mega text-[10vw] md:text-[12vw] lg:text-[180px] leading-[.78]">
                  <span className="font-serif-it italic font-normal">25</span>
                  <span className="text-clay-500">+</span>
                </div>
                <div className="mt-4 text-[13px] mono tracking-[0.22em] uppercase opacity-70">
                  Specialties
                </div>
              </div>

              <div className="col-span-6 md:col-span-5 lg:col-span-5 reveal md:translate-y-6 md:text-right">
                <div className="label opacity-60 md:flex md:justify-end">
                  — 04 —
                </div>
                <div className="mt-3 h-mega text-[10vw] md:text-[11vw] lg:text-[160px] leading-[.78]">
                  4.9<span className="text-clay-500">★</span>
                </div>
                <div className="mt-4 text-[13px] mono tracking-[0.22em] uppercase opacity-70">
                  Average rating
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-bone py-[8vw] mt-10 md:py-[18vw] relative">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-start">
              <div className="col-span-12 md:col-span-6 reveal">
                <h2 className="font-display font-bold text-[10vw] md:text-[6.5vw] lg:text-[88px] leading-[.95] mt-2">
                  Does this
                  <span className="font-serif-it ml-4 italic font-normal text-clay-500">
                    sound
                  </span>
                  <br />
                  like you, doctor?
                </h2>
                <p className="mt-7 text-[16px] leading-[1.65] max-w-[42ch] text-ink/80">
                  You're brilliant at treating patients — we're brilliant at
                  designing the content that brings them in. **Read the list.
                  Tick what's true.**
                </p>
              </div>

              <ul className="col-span-12 md:col-span-5 md:col-start-8 mt-8 md:mt-0 space-y-4 reveal">
                {[
                  "Instagram & Facebook are inactive or inconsistent.",
                  "No time to post daily content.",
                  "Your clinic looks unprofessional next to the competition.",
                  "Other doctors in your area are getting more visibility.",
                  "No reels or properly engaging content.",
                  "Important festivals & awareness days slip past you.",
                  "Engagement and reach are near zero.",
                  "Tried freelancers — quality and consistency just isn't there.",
                ].map((text, i) => {
                  const isChecked = checkedItems[i];
                  return (
                    <li key={i} className="pain-item">
                      <button
                        onClick={() => toggleCheck(i)}
                        className="flex w-full items-start gap-4 p-2 text-left transition-all duration-300 rounded-xl hover:bg-clay-500/5 group"
                      >
                        {/* Interactive Checkbox */}
                        <div
                          className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-300 ${
                            isChecked
                              ? "bg-clay-500 border-clay-500 text-cream shadow-lg shadow-clay-500/20"
                              : "bg-transparent border-ink/10 text-transparent group-hover:border-clay-500/30"
                          }`}
                        >
                          <Check size={18} strokeWidth={3} />
                        </div>

                        <span
                          className={`text-[16px] sm:text-[18px] leading-snug transition-colors duration-300 ${
                            isChecked ? "text-ink font-semibold" : "text-ink/60"
                          }`}
                        >
                          {text}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Inverted Callout - Dynamic Text */}
            <div className="reveal mt-16 sm:mt-24 bg-ink text-cream rounded-[24px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="max-w-[60ch]">
                <div className="mono text-[11px] tracking-[0.22em] uppercase text-cream/60">
                  — Perspective
                </div>
                <p className="mt-4 text-[22px] sm:text-[28px] leading-[1.25] font-display font-medium">
                  {Object.values(checkedItems).some((val) => val) ? (
                    <>
                      You ticked{" "}
                      <span className="font-serif-it italic text-clay-500">
                        one or more
                      </span>{" "}
                      — you're not alone.
                    </>
                  ) : (
                    <>
                      If you ticked even{" "}
                      <span className="font-serif-it italic text-clay-500">
                        one
                      </span>{" "}
                      of these — you're not alone.
                    </>
                  )}
                </p>
                <p className="mt-2 text-cream/60 text-lg">
                  Over{" "}
                  <span className="text-cream font-bold">2,000+ doctors</span>{" "}
                  were in your shoes before joining Palera.
                </p>
              </div>
              <a
                href="#solution"
                className="btn-cta btn-cta--cream shrink-0 px-8 py-5 bg-cream text-ink rounded-full font-bold hover:bg-clay-500 hover:text-cream transition-all duration-300 hover:scale-105"
              >
                See how we fix this →
              </a>
            </div>
          </div>
        </section>

        {/* ============================ §04 SOLUTION (3 PILLARS) ============================ */}
        {/* <section id="solution" className="section">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <h2 className="col-span-12 md:col-span-10 h-display text-[10vw] md:text-[6vw] lg:text-[88px]">
                We design.{" "}
                <span className="font-serif-custom italic font-normal text-clay-500">
                  You post.
                </span>{" "}
                You grow.
              </h2>
            </div>

            <div className="reveal mt-10">
              <div
                className="rule on"
                style={{ background: "var(--color-ink)" }}
              ></div>
            </div>

            <div className="mt-14 grid grid-cols-12 gap-6">
              <article className="lift col-span-12 md:col-span-4 border border-ink/15 rounded-[18px] p-7 reveal bg-cream">
                <div className="flex items-start justify-between">
                  <div className="label opacity-60">— Step 01</div>
                  <div className="font-mono text-[11px] opacity-50">
                    .studio
                  </div>
                </div>
                <svg
                  className="mt-8"
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  fill="none"
                >
                  <circle
                    cx="20"
                    cy="20"
                    r="10"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="44"
                    cy="22"
                    r="6"
                    stroke="#D4633F"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="14"
                    y="38"
                    width="36"
                    height="14"
                    rx="3"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />
                  <path d="M14 45h36" stroke="#0A0A0A" strokeWidth="1.5" />
                </svg>
                <h3 className="mt-7 font-display font-bold text-[28px] leading-[1.05]">
                  We design.
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink/75 max-w-[34ch]">
                  A dedicated healthcare design team builds your daily creatives
                  and reels — on-brand, on-schedule, every day of the year.
                </p>
              </article>

              <article className="lift col-span-12 md:col-span-4 border border-ink/15 rounded-[18px] p-7 reveal md:translate-y-10 bg-cream">
                <div className="flex items-start justify-between">
                  <div className="label opacity-60">— Step 02</div>
                  <div className="font-mono text-[11px] opacity-50">.you</div>
                </div>
                <svg
                  className="mt-8"
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  fill="none"
                >
                  <rect
                    x="20"
                    y="8"
                    width="24"
                    height="48"
                    rx="4"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="24"
                    y="14"
                    width="16"
                    height="24"
                    rx="1.5"
                    stroke="#D4633F"
                    strokeWidth="1.5"
                  />
                  <circle cx="32" cy="48" r="2" fill="#0A0A0A" />
                </svg>
                <h3 className="mt-7 font-display font-bold text-[28px] leading-[1.05]">
                  You post.
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink/75 max-w-[34ch]">
                  Receive ready-to-post content via WhatsApp or Drive. Posting
                  takes under two minutes a day. That&apos;s the entire ask.
                </p>
              </article>

              <article className="lift col-span-12 md:col-span-4 border border-ink/15 rounded-[18px] p-7 reveal bg-cream">
                <div className="flex items-start justify-between">
                  <div className="label opacity-60">— Step 03</div>
                  <div className="font-mono text-[11px] opacity-50">
                    .growth
                  </div>
                </div>
                <svg
                  className="mt-8"
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  fill="none"
                >
                  <path
                    d="M8 48 L22 32 L34 40 L56 14"
                    stroke="#0A0A0A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M40 14H56V30"
                    stroke="#D4633F"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="22" cy="32" r="2" fill="#D4633F" />
                </svg>
                <h3 className="mt-7 font-display font-bold text-[28px] leading-[1.05]">
                  You grow.
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink/75 max-w-[34ch]">
                  More visibility, more trust, more patient inquiries — every
                  single month, with measurable consistency.
                </p>
              </article>
            </div>
          </div>
        </section> */}

        {/* ============================ §05 WHAT YOU GET — BENTO ============================ */}
        <section id="features" className="section">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[10vw] md:text-[5.5vw] lg:text-[80px]">
                  Everything your clinic needs to{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    dominate
                  </span>{" "}
                  social media.
                </h2>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-12 gap-4 sm:gap-5 auto-rows-[minmax(180px,auto)]">
              {/* 365 creatives */}
              <article className="lift col-span-12 md:col-span-7 row-span-2 rounded-[18px] bg-ink text-cream p-8 sm:p-10 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
                    backgroundSize: "22px 22px",
                  }}
                ></div>
                <div className="flex items-center justify-between">
                  <div className="label text-cream/60">— 01</div>
                  <div className="font-mono text-[11px] opacity-60">Daily</div>
                </div>
                <h3 className="mt-10 font-display font-bold text-[14vw] md:text-[7vw] lg:text-[120px] leading-[.85]">
                  365
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    .
                  </span>
                </h3>
                <div className="mt-6 max-w-[44ch] text-[16px] leading-[1.55] text-cream/80">
                  Professional creatives a year — daily posts designed by
                  experts who understand healthcare. Festivals, awareness days,
                  patient education, brand consistency — all done for you.
                </div>
              </article>

              {/* Reels */}
              <article className="lift col-span-12 md:col-span-5 row-span-1 rounded-[18px] bg-clay-500 text-cream p-7 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="label text-cream/70">— 02</div>
                  <div className="font-mono text-[11px] opacity-70">9:16</div>
                </div>
                <h3 className="mt-7 font-display font-bold text-[34px] leading-[1.05]">
                  Reels that{" "}
                  <span className="font-serif-custom italic font-normal">
                    actually
                  </span>{" "}
                  get reach.
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-cream/85 max-w-[36ch]">
                  Trend-based, engaging reels built for the algorithm —
                  informative + promotional formats that turn viewers into
                  inquiries.
                </p>
              </article>

              {/* Doctor team */}
              <article className="lift col-span-12 md:col-span-5 row-span-1 rounded-[18px] border border-ink/15 p-7 relative bg-cream">
                <div className="flex items-center justify-between">
                  <div className="label opacity-60">— 03</div>
                  <div className="font-mono text-[11px] opacity-50">
                    healthcare-only
                  </div>
                </div>
                <h3 className="mt-7 font-display font-bold text-[28px] leading-[1.05]">
                  A team that speaks{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    &apos;doctor&apos;
                  </span>
                  .
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-ink/75">
                  Not restaurants and gyms. Cardiology, dentistry, dermatology,
                  gynecology, pediatrics & 20+ more.
                </p>
              </article>

              {/* Festival */}
              <article className="lift col-span-6 md:col-span-3 row-span-1 rounded-[18px] bg-bone p-6">
                <div className="label opacity-60">— 04</div>
                <h3 className="mt-5 font-display font-bold text-[20px] leading-[1.1]">
                  Never miss an awareness day.
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-ink/70">
                  Diwali, Doctors&apos; Day, World Heart Day — ready before you
                  remember.
                </p>
              </article>

              {/* Trust */}
              <article className="lift col-span-6 md:col-span-4 row-span-1 rounded-[18px] border border-ink/15 p-6 bg-cream">
                <div className="label opacity-60">— 05</div>
                <h3 className="mt-5 font-display font-bold text-[20px] leading-[1.1]">
                  Content that{" "}
                  <span className="font-serif-custom italic font-normal">
                    builds
                  </span>{" "}
                  trust.
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-ink/70">
                  Educational posts that answer real patient questions;
                  messaging that turns followers into bookings.
                </p>
              </article>

              {/* Zero effort */}
              <article className="lift col-span-12 md:col-span-5 row-span-1 rounded-[18px] bg-bone p-6">
                <div className="label opacity-60">— 06</div>
                <h3 className="mt-5 font-display font-bold text-[20px] leading-[1.1]">
                  Zero effort from your side.
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-ink/70">
                  No planning. No designing. No editing. No hiring. Share
                  details once — we handle everything.
                </p>
              </article>

              {/* Identity */}
              <article className="lift col-span-6 md:col-span-4 row-span-1 rounded-[18px] border border-ink/15 p-6 bg-cream">
                <div className="label opacity-60">— 07</div>
                <h3 className="mt-5 font-display font-bold text-[20px] leading-[1.1]">
                  Your clinic, your identity.
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-ink/70">
                  Logo, colors, doctor photo, contact details — every creative
                  is unmistakably yours.
                </p>
              </article>

              {/* Turnaround */}
              <article className="lift col-span-6 md:col-span-3 row-span-1 rounded-[18px] bg-ink text-cream p-6">
                <div className="label text-cream/60">— 08</div>
                <h3 className="mt-5 font-display font-bold text-[20px] leading-[1.1]">
                  Quick turnaround. Smooth revisions.
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-cream/70">
                  Dedicated support. Fast response. Revisions included.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ============================ §06 DEMO WORK ============================ */}
        <section id="work" className="section bg-bone">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[10vw] md:text-[5.5vw] lg:text-[80px]">
                  A glimpse of what we make{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    every day.
                  </span>
                </h2>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-2">
              {specs.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSpec(s.id)}
                  className={`spec-pill ${activeSpec === s.id ? "active" : ""}`}
                >
                  <span className="swatch"></span>
                  {s.label}
                </button>
              ))}
            </div>

            <div className="mt-8 -mx-6 sm:-mx-10 px-6 sm:px-10 flex gap-4 overflow-x-auto no-sb snap-x snap-mandatory pb-4 transition-opacity duration-200">
              {galleryTiles.map((t, i) => {
                const wide = t.kind === "image";
                const w = wide
                  ? "w-[260px] sm:w-[320px]"
                  : "w-[200px] sm:w-[240px]";
                const aspect = wide ? "aspect-square" : "aspect-[9/16]";
                const isCream = t.tone === "duo-cream";
                return (
                  <div
                    key={i}
                    className={`snap-start shrink-0 ${w} ${aspect} rounded-[14px] overflow-hidden relative zoom group bg-ink`}
                  >
                    <div
                      className={`absolute inset-0 ${t.tone} opacity-95`}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"></div>
                    <div
                      className={`absolute top-3 left-3 font-mono text-[10px] tracking-[0.22em] uppercase px-2 py-1 rounded-full backdrop-blur ${isCream ? "text-ink/80 bg-cream/70" : "text-cream/90 bg-ink/40"}`}
                    >
                      {t.kind}
                    </div>
                    <div
                      className={`absolute bottom-4 left-4 right-4 ${isCream ? "text-ink" : "text-cream"}`}
                    >
                      <div className="font-display font-bold text-[16px] leading-tight">
                        {t.label}
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-70 mt-1">
                        {t.specLabel} · {t.meta}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================ §07 TESTIMONIALS ============================ */}
        <section className="section">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[10vw] md:text-[5.5vw] lg:text-[80px]">
                  What 2,000+ doctors are{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    saying.
                  </span>
                </h2>
              </div>
            </div>

            <div className="reveal relative mt-16 sm:mt-24 min-h-[420px] sm:min-h-[480px]">
              <div
                aria-hidden="true"
                className="absolute -top-12 -left-2 sm:-left-6 font-serif-custom italic font-normal text-[200px] sm:text-[320px] leading-[.8] text-ink/[0.08] select-none pointer-events-none"
              >
                &ldquo;
              </div>

              <div className="relative grid grid-cols-12 gap-6">
                <blockquote className="col-span-12 md:col-span-9">
                  <p
                    className={`font-serif-custom italic font-normal text-[8vw] md:text-[5vw] lg:text-[64px] leading-[1.05] tracking-tight transition-opacity duration-500 ${tFade ? "opacity-100" : "opacity-0"}`}
                  >
                    &ldquo;{testimonials[tIndex].q}&rdquo;
                  </p>
                </blockquote>
                <div className="col-span-12 md:col-span-3 md:pt-8 flex md:flex-col gap-5 md:gap-2 items-start md:justify-end">
                  <div
                    className={`transition-opacity duration-500 ${tFade ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="label opacity-60">— Attribution</div>
                    <div className="mt-3 font-display font-bold text-[18px]">
                      {testimonials[tIndex].n}
                    </div>
                    <div className="font-mono text-[12px] opacity-70 mt-1">
                      {testimonials[tIndex].s} · {testimonials[tIndex].c}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-14 flex items-center justify-between border-t border-ink/15 pt-6">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setTFade(false);
                      setTimeout(() => {
                        setTIndex(
                          (i) =>
                            (i - 1 + testimonials.length) % testimonials.length,
                        );
                        setTFade(true);
                      }, 280);
                    }}
                    aria-label="Previous"
                    className="h-12 w-12 rounded-full border border-ink/20 hover:border-clay-500 grid place-items-center transition"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M15 18l-6-6 6-6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => {
                      setTFade(false);
                      setTimeout(() => {
                        setTIndex((i) => (i + 1) % testimonials.length);
                        setTFade(true);
                      }, 280);
                    }}
                    aria-label="Next"
                    className="h-12 w-12 rounded-full border border-ink/20 hover:border-clay-500 grid place-items-center transition"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M9 6l6 6-6 6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="font-mono text-[12px] tracking-[0.18em] uppercase opacity-70">
                  {String(tIndex + 1).padStart(2, "0")} /{" "}
                  {String(testimonials.length).padStart(2, "0")}
                </div>
              </div>
            </div>

            {/* Logo Strip */}
            <div className="mt-24 sm:mt-32">
              <div className="flex items-center gap-4">
                <div
                  className="rule on"
                  style={{
                    background: "rgba(10,10,10,0.18)",
                    height: "1px",
                    flex: 1,
                  }}
                ></div>
                <span className="label opacity-70">
                  Trusted by clinics &amp; hospitals across India
                </span>
                <div
                  className="rule on"
                  style={{
                    background: "rgba(10,10,10,0.18)",
                    height: "1px",
                    flex: 1,
                  }}
                ></div>
              </div>
              <div className="mt-10 overflow-hidden">
                <div className="marquee-track flex gap-12 sm:gap-16 items-center w-max font-display font-bold text-[22px] tracking-tight opacity-70 hover:opacity-100 transition">
                  {[
                    "Aarogya Clinic",
                    "Sunrise Dental",
                    "Mediheal Hospitals",
                    "Lotus Skin Care",
                    "HeartCore Cardio",
                    "BrightSmile Dental",
                    "NewLife Gynecology",
                    "Kavya Pediatrics",
                    "Astha ENT",
                    "OrthoFirst",
                    "Vedam Hospitals",
                    "Pranav Diagnostics",
                  ].map((n, i) => (
                    <React.Fragment key={i}>
                      <span className="font-display font-bold tracking-tight">
                        {n}
                      </span>
                      <span className="opacity-30">·</span>
                    </React.Fragment>
                  ))}
                  {[
                    "Aarogya Clinic",
                    "Sunrise Dental",
                    "Mediheal Hospitals",
                    "Lotus Skin Care",
                    "HeartCore Cardio",
                    "BrightSmile Dental",
                    "NewLife Gynecology",
                    "Kavya Pediatrics",
                    "Astha ENT",
                    "OrthoFirst",
                    "Vedam Hospitals",
                    "Pranav Diagnostics",
                  ].map((n, i) => (
                    <React.Fragment key={`d-${i}`}>
                      <span className="font-display font-bold tracking-tight">
                        {n}
                      </span>
                      <span className="opacity-30">·</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ §08 OFFER (DARK ISLAND) ============================ */}
        <section
          id="offer"
          className="section island-ink relative overflow-hidden scroll-mt-12"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          ></div>

          <div className="max-w-[1500px] mx-auto px-6 sm:px-10 relative">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[12vw] md:text-[7vw] lg:text-[112px] text-cream">
                  Try Palera{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    risk-free
                  </span>
                  .
                </h2>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-7 relative">
                <div className="label text-cream/50">— Pricing</div>
                <div className="mt-3 relative inline-block">
                  <span className="block h-mega text-[42vw] md:text-[24vw] lg:text-[360px] leading-[.78] text-cream">
                    <span className="text-clay-500">₹</span>799
                  </span>
                  <div className="absolute -top-6 -right-2 sm:right-6 rotate-[8deg]">
                    <div className="relative font-serif-custom italic font-normal text-[28px] sm:text-[42px] text-cream/55">
                      ₹1,999
                      <svg
                        className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
                        viewBox="0 0 200 20"
                        preserveAspectRatio="none"
                        width="100%"
                        height="14"
                      >
                        <path
                          d="M2 12 C 50 4, 110 18, 198 8"
                          fill="none"
                          stroke="#D4633F"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute -bottom-2 right-0 sm:right-12 rotate-[-6deg]">
                    <span className="inline-block bg-clay-500 text-cream px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.22em] uppercase">
                      60% off · launch
                    </span>
                  </div>
                </div>
                <div className="mt-2 font-mono text-[12px] tracking-[0.22em] uppercase text-cream/60">
                  / month · one-time trial
                </div>
              </div>

              <div className="col-span-12 md:col-span-5 md:translate-y-6">
                <div className="border border-cream/15 rounded-[18px] p-7 sm:p-9 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div className="label text-cream/60">— Trial pack</div>
                    <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-clay-500 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-clay-500 pulse-low"></span>
                      Expires in <span>{timeLeft}</span>
                    </div>
                  </div>

                  <ul className="mt-7 space-y-4">
                    {[
                      {
                        t: "30 image creatives",
                        d: "custom-designed for your clinic",
                      },
                      { t: "3 high-performance reels", d: "built for reach" },
                      {
                        t: "Full customization",
                        d: "logo, colors, contact details",
                      },
                      { t: "Festival & awareness posts", d: "included" },
                      { t: "Dedicated support team", d: "" },
                      {
                        t: "7-day money-back guarantee",
                        d: "full refund, no questions",
                      },
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="check-clay"></span>
                        <span>
                          <strong>{item.t}</strong>
                          {item.d ? ` — ${item.d}` : ""}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button className="mt-9 w-full btn-cta btn-cta--clay justify-center">
                    Get my trial for ₹799 →
                  </button>

                  <div className="mt-5 grid grid-cols-3 gap-3 text-[11px] font-mono uppercase tracking-[0.15em] text-cream/60">
                    <div>Secure payment</div>
                    <div>10-min callback</div>
                    <div>7-day refund</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ §09 YEARLY PACKAGES ============================ */}
        <section id="pricing" className="section">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[10vw] md:text-[5.5vw] lg:text-[80px]">
                  Or commit.{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    Go yearly.
                  </span>
                </h2>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-12 gap-4 sm:gap-5 items-end">
              {/* Trial */}
              <article className="lift col-span-12 md:col-span-3 rounded-[18px] border border-ink/15 p-7 reveal bg-cream">
                <div className="flex justify-between items-start">
                  <span className="label opacity-60">— Trial</span>
                  <span className="font-mono text-[11px] opacity-50">
                    / pack 1
                  </span>
                </div>
                <h3 className="mt-6 font-display font-bold text-[26px] leading-tight">
                  30-day starter
                </h3>
                <div className="mt-5 font-display font-bold text-[56px] leading-none">
                  ₹799
                  <span className="text-[18px] opacity-60 font-medium">
                    /mo
                  </span>
                </div>
                <div className="font-mono text-[11px] opacity-60 mt-1">
                  Then upgrade yearly
                </div>
                <ul className="mt-6 space-y-2.5 text-[14px] text-ink/85">
                  <li className="flex gap-2">
                    <span className="dot"></span>30 image creatives
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>3 reels
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>7-day money-back
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>Full customization
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>Dedicated support
                  </li>
                </ul>
                <a
                  href="#offer"
                  className="mt-7 inline-flex items-center gap-2 ulink font-display font-bold text-[14px]"
                >
                  Start trial →
                </a>
              </article>

              {/* Image Pack */}
              <article className="lift col-span-12 md:col-span-3 md:translate-y-4 rounded-[18px] border border-ink/15 p-7 reveal bg-cream">
                <div className="flex justify-between items-start">
                  <span className="label opacity-60">— Image pack</span>
                  <span className="font-mono text-[11px] opacity-50">
                    / pack 2
                  </span>
                </div>
                <h3 className="mt-6 font-display font-bold text-[26px] leading-tight">
                  365 creatives
                </h3>
                <div className="mt-5 font-display font-bold text-[56px] leading-none">
                  ₹4,999
                  <span className="text-[18px] opacity-60 font-medium">
                    /yr
                  </span>
                </div>
                <div className="font-mono text-[11px] opacity-60 mt-1">
                  ≈ ₹416 / month
                </div>
                <ul className="mt-6 space-y-2.5 text-[14px] text-ink/85">
                  <li className="flex gap-2">
                    <span className="dot"></span>365 image creatives
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>All festivals &amp; awareness
                    days
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>Full clinic customization
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>Dedicated support team
                  </li>
                </ul>
                <a
                  href="#offer"
                  className="mt-7 inline-flex items-center gap-2 ulink font-display font-bold text-[14px]"
                >
                  Choose →
                </a>
              </article>

              {/* Reel 6 */}
              <article className="lift col-span-12 md:col-span-3 rounded-[18px] border border-ink/15 p-7 reveal bg-cream">
                <div className="flex justify-between items-start">
                  <span className="label opacity-60">— Reel 6</span>
                  <span className="font-mono text-[11px] opacity-50">
                    / pack 3
                  </span>
                </div>
                <h3 className="mt-6 font-display font-bold text-[26px] leading-tight">
                  72 reels / yr
                </h3>
                <div className="mt-5 font-display font-bold text-[56px] leading-none">
                  ₹15,000
                  <span className="text-[18px] opacity-60 font-medium">
                    /yr
                  </span>
                </div>
                <div className="font-mono text-[11px] opacity-60 mt-1">
                  6 reels every month
                </div>
                <ul className="mt-6 space-y-2.5 text-[14px] text-ink/85">
                  <li className="flex gap-2">
                    <span className="dot"></span>6 high-perf reels / mo
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>Trend-based formats
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>Custom branded reels
                  </li>
                  <li className="flex gap-2">
                    <span className="dot"></span>Dedicated support
                  </li>
                </ul>
                <a
                  href="#offer"
                  className="mt-7 inline-flex items-center gap-2 ulink font-display font-bold text-[14px]"
                >
                  Choose →
                </a>
              </article>

              {/* Reel 12 */}
              <article className="lift col-span-12 md:col-span-3 md:-translate-y-6 md:scale-[1.02] rounded-[18px] bg-clay-500 text-cream p-7 reveal relative">
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-cream text-clay-500 px-3 py-1 font-mono text-[10px] tracking-[0.22em] uppercase">
                  ★ Best value
                </span>
                <div className="flex justify-between items-start">
                  <span className="label text-cream/60">— Reel 12</span>
                  <span className="font-mono text-[11px] text-cream/60">
                    / pack 4
                  </span>
                </div>
                <h3 className="mt-6 font-display font-bold text-[26px] leading-tight">
                  144 premium reels + free image pack
                </h3>
                <div className="mt-5 font-display font-bold text-[56px] leading-none">
                  ₹25,000
                  <span className="text-[18px] opacity-70 font-medium">
                    /yr
                  </span>
                </div>
                <div className="font-mono text-[11px] text-cream/70 mt-1">
                  + image pack worth ₹4,999 free
                </div>
                <ul className="mt-6 space-y-2.5 text-[14px]">
                  <li className="flex gap-2">
                    <span className="dot dot-light"></span>12 premium reels /
                    month
                  </li>
                  <li className="flex gap-2">
                    <span className="dot dot-light"></span>Priority delivery
                  </li>
                  <li className="flex gap-2">
                    <span className="dot dot-light"></span>Trend + promo formats
                  </li>
                  <li className="flex gap-2">
                    <span className="dot dot-light"></span>Best price-per-reel
                  </li>
                </ul>
                <a
                  href="#offer"
                  className="mt-7 inline-flex items-center gap-2 font-display font-bold text-[14px] underline underline-offset-4"
                >
                  Choose Reel 12 →
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ============================ §10 COMPARISON ============================ */}
        <section className="section bg-bone">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[10vw] md:text-[5.5vw] lg:text-[80px]">
                  Freelancers, agencies,{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    us.
                  </span>
                </h2>
              </div>
            </div>

            {/* Desktop */}
            <div className="mt-14 hidden md:grid grid-cols-12">
              <div className="col-span-5 px-6 py-5 font-display font-bold text-[15px]">
                Feature
              </div>
              <div className="col-span-2 px-4 py-5 text-center label">
                Freelancers
              </div>
              <div className="col-span-2 px-4 py-5 text-center label">
                Other agencies
              </div>
              <div className="col-span-3 px-4 py-5 text-center font-display font-bold text-[14px] text-cream bg-clay-500 rounded-t-[12px]">
                Palera Design
              </div>
              {compRows.map((r, i) => {
                const last = i === compRows.length - 1;
                const icon = (s) => {
                  if (s === "yes")
                    return (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12l4 4L19 7" />
                      </svg>
                    );
                  if (s === "partial")
                    return (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      >
                        <path d="M5 12h14" />
                      </svg>
                    );
                  return (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  );
                };
                return (
                  <React.Fragment key={i}>
                    <div className="col-span-5 px-6 py-5 border-t border-ink/15 text-[15px]">
                      {r[0]}
                    </div>
                    <div className="col-span-2 px-4 py-5 border-t border-ink/15 grid place-items-center opacity-60">
                      {icon(r[1])}
                    </div>
                    <div className="col-span-2 px-4 py-5 border-t border-ink/15 grid place-items-center opacity-60">
                      {icon(r[2])}
                    </div>
                    <div
                      className={`col-span-3 px-4 py-5 grid place-items-center text-cream bg-clay-500 ${last ? "rounded-b-[12px]" : ""}`}
                    >
                      {icon(r[3])}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            {/* Mobile */}
            <div className="mt-10 md:hidden divide-y divide-ink/15">
              {compRows.map((r, i) => {
                const icon = (s) => {
                  if (s === "yes")
                    return (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12l4 4L19 7" />
                      </svg>
                    );
                  if (s === "partial")
                    return (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      >
                        <path d="M5 12h14" />
                      </svg>
                    );
                  return (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  );
                };
                return (
                  <div key={i} className="py-4">
                    <div className="font-display font-bold text-[15px]">
                      {r[0]}
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-3 text-[11px] font-mono uppercase tracking-[0.18em] opacity-70">
                      <div className="flex flex-col items-center gap-2">
                        {icon(r[1])}
                        <span>Freelancer</span>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        {icon(r[2])}
                        <span>Agency</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 bg-clay-500 text-cream rounded-lg p-2">
                        {icon(r[3])}
                        <span>Palera</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================ §11 HOW IT WORKS ============================ */}
        {/* <section className="section">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[10vw] md:text-[5.5vw] lg:text-[80px]">
                  3 simple{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    steps.
                  </span>
                </h2>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-12 gap-y-12 gap-x-6 relative">
              <svg
                className="hidden md:block absolute left-[8%] right-[8%] top-[120px] h-2 w-[84%]"
                viewBox="0 0 1000 8"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 4 L998 4"
                  fill="none"
                  stroke="#D4633F"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                />
              </svg>

              <article className="col-span-12 md:col-span-4 reveal">
                <div className="font-display font-bold text-[36vw] md:text-[20vw] lg:text-[260px] text-ink leading-[.78]">
                  1
                </div>
                <h3 className="mt-6 font-display font-bold text-[26px]">
                  Choose &amp; pay.
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-ink/75 max-w-[34ch]">
                  Click the button. Pick the trial or yearly plan. Complete
                  secure payment.
                </p>
              </article>

              <article className="col-span-12 md:col-span-4 reveal md:translate-y-12">
                <div className="font-display font-bold text-[36vw] md:text-[20vw] lg:text-[260px] text-clay-500 leading-[.78]">
                  2
                </div>
                <h3 className="mt-6 font-display font-bold text-[26px]">
                  Onboard{" "}
                  <span className="font-serif-custom italic font-normal">
                    in five.
                  </span>
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-ink/75 max-w-[34ch]">
                  Our team contacts you within 10 mins. Share your clinic
                  details, logo and preferences.
                </p>
              </article>

              <article className="col-span-12 md:col-span-4 reveal">
                <div className="font-display font-bold text-[36vw] md:text-[20vw] lg:text-[260px] text-ink leading-[.78]">
                  3
                </div>
                <h3 className="mt-6 font-display font-bold text-[26px]">
                  Sit back &amp; grow.
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-ink/75 max-w-[34ch]">
                  Professionally designed content arrives on schedule. You post.
                  You grow.
                </p>
              </article>
            </div>
          </div>
        </section> */}

        {/* ============================ §12 FAQ ============================ */}
        <section id="faq" className="section bg-bone">
          <div className="max-w-[1100px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-display text-[10vw] md:text-[5.5vw] lg:text-[72px]">
                  Frequently asked{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    questions.
                  </span>
                </h2>
              </div>
            </div>

            <div className="mt-14">
              {faqs.map(([q, a], i) => (
                <details
                  key={i}
                  className="faq-item group"
                  open={openFaq === i}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenFaq(openFaq === i ? null : i);
                  }}
                >
                  <summary className="flex items-start gap-6 py-7">
                    <span className="font-mono text-[12px] opacity-50 mt-2 w-8 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display font-medium text-[20px] sm:text-[26px] leading-[1.2] flex-1 pr-6">
                      {q}
                    </span>
                    <span className="plus mt-2 grid place-items-center h-9 w-9 rounded-full border border-ink/20 shrink-0">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <div className="pb-7 pl-14 pr-6 max-w-[60ch] text-[15.5px] leading-[1.6] text-ink/75">
                    {a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ §13 FINAL CTA ============================ */}
        <section className="section island-ink relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #d4633f 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          ></div>

          <div className="max-w-[1500px] mx-auto px-6 sm:px-10 relative">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 md:col-span-10">
                <h2 className="h-mega text-[14vw] md:text-[10vw] lg:text-[160px] text-cream">
                  <span>Your</span> <span>competitors</span>
                  <br />
                  <span>are</span>{" "}
                  <span className="font-serif-custom italic font-normal text-clay-500">
                    posting
                  </span>{" "}
                  <span>today.</span>
                </h2>
                <p className="mt-10 max-w-[58ch] text-[18px] sm:text-[20px] leading-[1.45] text-cream/80">
                  You could be too. Stop losing patients to clinics with better
                  online presence. Start your ₹799 trial — see the difference in
                  30 days, with zero risk.
                </p>

                <div className="mt-12 flex flex-wrap items-center gap-6">
                  <a href="#offer" className="btn-cta btn-cta--clay">
                    Start ₹799 trial →
                  </a>
                  <span className="font-mono text-[12px] tracking-[0.22em] uppercase text-cream/60 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-clay-500 pulse-low"></span>
                    Offer expires in{" "}
                    <span className="font-display font-bold text-cream tracking-tight tabular-nums">
                      {timeLeft}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* ============================ FOOTER ============================ */}
      <footer className="py-16 bg-cream">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-12 gap-6 items-start">
            <div className="col-span-12 md:col-span-6">
              <div className="h-display text-[14vw] md:text-[8vw] lg:text-[120px]">
                Palera
                <span className="font-serif-custom italic font-normal text-clay-500">
                  .
                </span>
              </div>
              <p className="mt-6 max-w-[44ch] text-[14px] leading-[1.6] text-ink/70">
                A studio for doctors. Made in India, for Indian healthcare. We
                design, you post, you grow.
              </p>
            </div>
            <div className="col-span-6 md:col-span-2">
              <div className="label opacity-60">— Studio</div>
              <ul className="mt-4 space-y-2 text-[14px]">
                <li>
                  <a className="ulink" href="#work">
                    Work
                  </a>
                </li>
                <li>
                  <a className="ulink" href="#features">
                    What we do
                  </a>
                </li>
                <li>
                  <a className="ulink" href="#offer">
                    Trial
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-6 md:col-span-2">
              <div className="label opacity-60">— Contact</div>
              <ul className="mt-4 space-y-2 text-[14px]">
                <li>
                  <a className="ulink" href="#">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a className="ulink" href="#">
                    Email
                  </a>
                </li>
                <li>
                  <a className="ulink" href="#">
                    Phone
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-2">
              <div className="label opacity-60">— Legal</div>
              <ul className="mt-4 space-y-2 text-[14px]">
                <li>
                  <a className="ulink" href="#">
                    Privacy
                  </a>
                </li>
                <li>
                  <a className="ulink" href="#">
                    Terms
                  </a>
                </li>
                <li>
                  <a className="ulink" href="#">
                    Refund
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-6 border-t border-ink/15 flex flex-col sm:flex-row justify-between gap-3 font-mono text-[11px] tracking-[0.18em] uppercase opacity-60">
            <div>© 2026 — Palera Design Studio</div>
            <div>Made in India · for Indian doctors</div>
          </div>
        </div>
      </footer>
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-6">
          {/* Close Background Overlay */}
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={() => setShowModal(false)}
          />

          {/* Close Button */}
          <button
            onClick={() => setShowModal(false)}
            className="absolute top-6 right-6 z-10 text-white/70 hover:text-white hover:scale-110 transition-all"
          >
            <X size={36} />
          </button>

          {/* Modal Content */}
          <div className="relative z-10 w-full max-w-4xl rounded-2xl overflow-hidden bg-ink shadow-2xl">
            <video
              className="w-full h-full max-h-[80vh] object-contain"
              autoPlay
              controls
              playsInline
            >
              <source src="/mobileview.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </div>
  );
}

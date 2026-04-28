"use client";

export default function Pricing() {
  return (
    <section className="section">
      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-3 gap-6">
        <div className="border p-6">₹799 Trial</div>
        <div className="border p-6">₹4999 Yearly</div>
        <div className="border p-6 bg-clay-500 text-white">Best Plan</div>
      </div>
    </section>
  );
}

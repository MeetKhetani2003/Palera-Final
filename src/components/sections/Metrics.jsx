"use client";

export default function Metrics() {
  return (
    <section className="section">
      <div className="max-w-[1500px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-6xl font-bold">2000+</h2>
            <p className="text-sm opacity-70">Happy doctors</p>
          </div>

          <div>
            <h2 className="text-6xl font-bold text-clay-500">5L+</h2>
            <p className="text-sm opacity-70">Creatives delivered</p>
          </div>

          <div>
            <h2 className="text-6xl font-bold">25+</h2>
            <p className="text-sm opacity-70">Specialties</p>
          </div>

          <div>
            <h2 className="text-6xl font-bold">4.9★</h2>
            <p className="text-sm opacity-70">Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}

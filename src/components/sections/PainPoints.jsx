"use client";

export default function PainPoints() {
  const items = [
    "Inactive social media",
    "No time to post",
    "Unprofessional presence",
    "Low visibility",
    "No reels",
    "Missing festivals",
    "Low engagement",
    "Freelancers not reliable",
  ];

  return (
    <section className="section bg-bone">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">Does this sound like you?</h2>

        <ul className="space-y-4">
          {items.map((item, i) => (
            <li key={i} className="border-b pb-3">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

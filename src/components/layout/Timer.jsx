"use client";

import { useEffect, useState } from "react";

export default function Timer() {
  const [time, setTime] = useState(600);

  useEffect(() => {
    const t = setInterval(() => {
      setTime((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(t);
  }, []);

  const m = String(Math.floor(time / 60)).padStart(2, "0");
  const s = String(time % 60).padStart(2, "0");

  return (
    <div className="fixed top-20 right-6">
      <div className="bg-black text-white px-4 py-2 rounded-full">
        {m}:{s}
      </div>
    </div>
  );
}

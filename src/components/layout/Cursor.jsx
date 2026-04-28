"use client";

import { useEffect } from "react";

export default function Cursor() {
  useEffect(() => {
    const dot = document.getElementById("cur-dot");
    const ring = document.getElementById("cur-ring");

    document.addEventListener("mousemove", (e) => {
      if (!dot || !ring) return;

      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
  }, []);

  return (
    <>
      <div id="cur-ring" className="cursor-ring" />
      <div id="cur-dot" className="cursor-dot" />
    </>
  );
}

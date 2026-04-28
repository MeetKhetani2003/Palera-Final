import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initReveal() {
  if (typeof window === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
      },
    );
  });
}

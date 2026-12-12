"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function InvitationMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(".opening-copy > *", { y: 22, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.1, stagger: 0.13, ease: "power3.out", delay: 0.2,
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 84%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".photo-reveal").forEach((element) => {
        gsap.fromTo(element, { clipPath: "inset(10% 0 10% 0)", scale: 1.045 }, {
          clipPath: "inset(0% 0 0% 0)", scale: 1, duration: 1.15, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
      gsap.to(".about-image-wrap img", {
        yPercent: -7, ease: "none",
        scrollTrigger: { trigger: ".about-section", start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    });

    return () => context.revert();
  }, []);

  return null;
}
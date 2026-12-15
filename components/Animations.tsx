"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/** Entrance, scroll-triggered and parallax animations for the whole page. */
export function Animations() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    let cancelled = false;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
    const refresh = () => ScrollTrigger.refresh();

    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const at = (trigger: gsap.DOMTarget, start = "top 85%") => ({ scrollTrigger: { trigger, start, once: true } });

        $$("[data-split]").forEach((el) => {
          const m = el.dataset.split;
          if (m === "chars") gsap.from($$(".c", el), { yPercent: 110, rotate: 6, duration: 0.9, stagger: 0.03, ease: "power4.out" });
          if (m === "words") gsap.from($$(".w, img", el), { yPercent: 100, opacity: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", ...at(el) });
          if (m === "fade") gsap.from($$(".w > .w, img", el), { opacity: 0, duration: 0.5, stagger: 0.035, ...at(el, "top 88%") });
          if (m === "flip")
            gsap.from($$(".c", el), {
              rotationY: () => gsap.utils.random(-110, 110),
              z: () => gsap.utils.random(150, 420),
              opacity: 0,
              duration: 1.1,
              stagger: { each: 0.03, from: "random" },
              ease: "power3.out",
              ...at(el, "top 90%"),
            });
        });

        $$("[data-fade]").forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", ...at(el, "top 90%") }));

        $$("[data-pop]").forEach((el, i) => {
          const r = Number(el.dataset.pop);
          gsap.fromTo(el, { scale: 0, rotate: r * -4 }, { scale: 1, rotate: r, duration: 0.9, delay: 0.5 + i * 0.12, ease: "back.out(1.8)", ...at(".chill", "top 55%") });
        });

        ScrollTrigger.batch(".item", {
          start: "top 92%",
          once: true,
          onEnter: (b) => gsap.from(b, { y: 60, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }),
        });

        // hero entrance, idle float, scroll parallax
        gsap
          .timeline({ delay: 0.25 })
          .from(".splash", { scale: 0.55, opacity: 0, duration: 1.2, ease: "expo.out" })
          .from(".cup", { yPercent: -50, rotate: 14, opacity: 0, duration: 1.1, ease: "back.out(1.4)" }, 0.1)
          .from(".hero-side", { y: 60, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }, 0.6)
          .to(".cup", { y: -12, duration: 2.2, yoyo: true, repeat: -1, ease: "sine.inOut" });
        gsap.to(".cup-wrap", { y: 90, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });

        // image parallax, CTA bars and glasses
        gsap.fromTo(".pic img", { yPercent: -13 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".pic", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(".film", { scale: 0.86, ease: "none", scrollTrigger: { trigger: ".film", start: "top 95%", end: "top 35%", scrub: 0.5 } });
        gsap.from(".bar", { scaleX: 0, duration: 0.9, stagger: 0.15, ease: "expo.out", ...at(".cta", "top 65%") });
        gsap.from(".g1", { x: -160, y: 80, rotate: -30, opacity: 0, duration: 1.1, delay: 0.4, ease: "back.out(1.5)", ...at(".cta", "top 60%") });
        gsap.from(".g2", { x: 160, y: 80, rotate: 30, opacity: 0, duration: 1.1, delay: 0.5, ease: "back.out(1.5)", ...at(".cta", "top 60%") });
        gsap.from(".giant span", { yPercent: 100, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".giant", start: "top bottom", once: true } });
      });
      if (document.readyState === "complete") refresh();
      else addEventListener("load", refresh, { once: true });
    });

    return () => {
      cancelled = true;
      removeEventListener("load", refresh);
      ctx?.revert();
    };
  }, []);

  return null;
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useCart } from "./Cart";
import { Arrow } from "./Icons";
import { prefersReducedMotion } from "@/lib/motion";

export function OrderButton() {
  const { count } = useCart();
  const badge = useRef<HTMLElement>(null);

  useEffect(() => {
    if (count && badge.current && !prefersReducedMotion())
      gsap.fromTo(badge.current, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
  }, [count]);

  return (
    <a className="btn" href="#menu">
      Order now{" "}
      <b id="count" ref={badge} hidden={!count}>
        {count || null}
      </b>
      <Arrow />
    </a>
  );
}

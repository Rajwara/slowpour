"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Close } from "./Icons";
import { prefersReducedMotion } from "@/lib/motion";

export function TopBar() {
  const [open, setOpen] = useState(true);
  const bar = useRef<HTMLDivElement>(null);
  if (!open) return null;

  const dismiss = () => {
    if (prefersReducedMotion() || !bar.current) return setOpen(false);
    gsap.to(bar.current, {
      height: 0,
      minHeight: 0,
      paddingBlock: 0,
      duration: 0.4,
      onComplete() {
        setOpen(false);
        requestAnimationFrame(() => ScrollTrigger.refresh());
      },
    });
  };

  return (
    <div className="topbar" id="topbar" ref={bar}>
      <p>
        <img src="/images/inline-bean.webp" alt="" width={28} height={19} />
        Cold-steeped overnight, poured fresh all day. <a href="#menu">See the menu</a>
      </p>
      <button id="closebar" aria-label="Dismiss announcement" onClick={dismiss}>
        <Close />
      </button>
    </div>
  );
}

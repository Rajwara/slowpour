"use client";

import { useEffect, useRef } from "react";

/** Giant footer word, scaled so it fits the content width exactly. */
export function Giant({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fit = () => {
      const g = box.current, s = word.current;
      if (!g || !s || !s.offsetWidth) return;
      const fs = parseFloat(getComputedStyle(g).fontSize);
      g.style.fontSize = (fs * g.clientWidth) / s.offsetWidth + "px";
    };
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  return (
    <div className="giant" aria-hidden="true" ref={box}>
      <span ref={word}>{text}</span>
    </div>
  );
}

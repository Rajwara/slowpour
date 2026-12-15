"use client";

import { useState } from "react";
import { FAQ } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div id="faqs">
      {FAQ.map(([q, a], i) => (
        <div key={i} className={`q${open === i ? " open" : ""}`} data-fade>
          <h3>
            <button aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? null : i)}>
              {q}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v18M5 14l7 7 7-7" />
              </svg>
            </button>
          </h3>
          <div className="a" id={`a${i}`}>
            <div>
              <p>{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { gsap } from "gsap";
import { MENU, type Drink } from "@/lib/content";
import { useCart } from "./Cart";
import { Arrow, Star } from "./Icons";
import { prefersReducedMotion } from "@/lib/motion";

function AddButton({ name }: { name: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      aria-label={`Add ${name} to cart`}
      onClick={() => {
        add();
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1200);
      }}
    >
      <span>{added ? "Added" : "Add to cart"}</span> <Arrow />
    </button>
  );
}

function Item({ drink, src }: { drink: Drink; src: string }) {
  return (
    <article className="item">
      <span className="rate">
        {drink.rating} <Star />
      </span>
      <img src={src} alt={drink.name} />
      <h3>{drink.name}</h3>
      <div className="buy">
        <span>${drink.price.toFixed(2)}</span>
        <AddButton name={drink.name} />
      </div>
    </article>
  );
}

export function Menu() {
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const grid = useRef<HTMLDivElement>(null);
  const changed = useRef(false);

  useEffect(() => {
    if (!changed.current || prefersReducedMotion() || !grid.current) return;
    const tween = gsap.from(grid.current.querySelectorAll(".item"), {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.07,
      ease: "power3.out",
    });
    return () => {
      tween.progress(1).kill();
    };
  }, [tab]);

  const pick = (i: number) => {
    changed.current = true;
    setTab(i);
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[e.key];
    if (!d) return;
    const n = (i + d + MENU.length) % MENU.length;
    pick(n);
    tabs.current[n]?.focus();
  };

  const current = MENU[tab];

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Drink type" data-fade>
        {MENU.map((m, i) => (
          <button
            key={m.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`t${i}`}
            aria-controls="grid"
            aria-selected={tab === i}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="grid" id="grid" role="tabpanel" aria-labelledby={`t${tab}`} ref={grid}>
        {current.items.map((drink, j) => (
          <Item key={`${current.key}-${j}`} drink={drink} src={`/images/menu-${current.key}-${j + 1}.webp`} />
        ))}
      </div>
    </>
  );
}

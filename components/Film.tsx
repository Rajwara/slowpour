"use client";

import { useRef, useState } from "react";
import { FILM_VIDEO } from "@/lib/content";
import { Close } from "./Icons";

export function Film() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  const open = () => {
    setPlaying(true);
    dlg.current?.showModal();
  };
  const close = () => dlg.current?.close();

  return (
    <>
      <button className="film" id="film" aria-label="Play the film" onClick={open}>
        <img src="/images/video-poster.webp" alt="Barista locking a portafilter into an espresso machine" />
        <span className="play">
          <svg viewBox="0 0 24 24">
            <path d="M7 4l13 8-13 8z" />
          </svg>
        </span>
      </button>
      <dialog
        id="dlg"
        ref={dlg}
        onClick={(e) => {
          if (e.target === dlg.current) close();
        }}
        onClose={() => setPlaying(false)}
      >
        <button id="dlgx" aria-label="Close film" onClick={close}>
          <Close />
        </button>
        <div id="dlgb">
          {playing &&
            (FILM_VIDEO ? (
              <video src={FILM_VIDEO} controls autoPlay playsInline />
            ) : (
              <>
                <img src="/images/film-still.webp" alt="A hand resting beside a cream-topped espresso" />
                <p>Your film plays here. Set FILM_VIDEO in lib/content.ts to the video&apos;s path.</p>
              </>
            ))}
        </div>
      </dialog>
    </>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { animate } from "animejs";

type ZoomImageProps = {
  src: string;
  alt: string;
};

const RADIUS = 12;
const CLEAR = "rgba(0, 0, 0, 0)";
const DARK = "rgba(0, 0, 0, 0.9)";

export default function ZoomImage({ src, alt }: ZoomImageProps) {
  const thumb = useRef<HTMLImageElement>(null);
  const full = useRef<HTMLImageElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function timing() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { duration: reduced ? 0 : 500, ease: "inOut(4)" };
  }

  // The transform that lays the full image, centered in the dialog, exactly over the thumbnail.
  function overThumb() {
    const rect = thumb.current!.getBoundingClientRect();
    const scale = rect.width / full.current!.offsetWidth;
    return {
      x: rect.left + rect.width / 2 - dialog.current!.clientWidth / 2,
      y: rect.top + rect.height / 2 - dialog.current!.clientHeight / 2,
      scale,
      borderRadius: `${RADIUS / scale}px`,
    };
  }

  function open() {
    const { width, height } = thumb.current!.getBoundingClientRect();
    const style = full.current!.style;
    style.aspectRatio = `${width} / ${height}`;
    style.width = `min(100%, calc((100dvh - 2rem) * ${width / height}))`;
    // Shows the thumbnail until the large file has loaded.
    style.backgroundImage = `url("${thumb.current!.currentSrc}")`;

    dialog.current!.showModal();
    const from = overThumb();
    thumb.current!.style.visibility = "hidden";
    animate(full.current!, {
      x: [from.x, 0],
      y: [from.y, 0],
      scale: [from.scale, 1],
      borderRadius: [from.borderRadius, `${RADIUS}px`],
      ...timing(),
    });
    animate(dialog.current!, { backgroundColor: [CLEAR, DARK], ...timing() });
  }

  function close() {
    animate(dialog.current!, { backgroundColor: CLEAR, ...timing() });
    animate(full.current!, {
      ...overThumb(),
      ...timing(),
      onComplete: () => {
        showThumb();
        dialog.current?.close();
      },
    });
  }

  function showThumb() {
    if (thumb.current) thumb.current.style.visibility = "";
  }

  return (
    <>
      <button
        type="button"
        className="block w-full mb-4 cursor-zoom-in"
        onClick={open}
      >
        <Image
          ref={thumb}
          className="w-full h-auto rounded-xl"
          src={src}
          width={800}
          height={800}
          alt={alt}
        />
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="w-full h-full max-w-none max-h-none overflow-hidden bg-transparent backdrop:bg-transparent"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        // The browser can force a close on a repeated Escape, skipping the animation.
        onClose={showThumb}
      >
        <button
          type="button"
          aria-label="Close"
          className="grid place-items-center w-full h-full p-4 cursor-zoom-out outline-none"
          onClick={close}
        >
          <Image
            ref={full}
            className="bg-cover will-change-transform"
            src={src}
            width={1920}
            height={1920}
            sizes="100vw"
            alt=""
          />
        </button>
      </dialog>
    </>
  );
}

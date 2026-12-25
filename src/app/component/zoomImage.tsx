"use client";

import { useRef } from "react";
import Image from "next/image";

type ZoomImageProps = {
  src: string;
  alt: string;
};

export default function ZoomImage({ src, alt }: ZoomImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="block w-full mb-4 cursor-zoom-in"
        onClick={() => dialog.current?.showModal()}
      >
        <Image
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
        className="w-full h-full max-w-none max-h-none bg-black/90 transition duration-300 starting:open:opacity-0 starting:open:scale-90 motion-reduce:transition-none"
      >
        <form method="dialog" className="h-full">
          <button
            aria-label="Close"
            className="block w-full h-full p-4 cursor-zoom-out outline-none"
          >
            <Image
              className="w-full h-full object-contain"
              src={src}
              width={1920}
              height={1920}
              sizes="100vw"
              alt=""
            />
          </button>
        </form>
      </dialog>
    </>
  );
}

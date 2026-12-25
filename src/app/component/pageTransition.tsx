"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { animate } from "animejs";

// Lives in the layout so it stays on screen while the page underneath changes.
export function Curtain() {
  const pathname = usePathname();
  const shownPath = useRef(pathname);

  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    animate("#curtain", {
      y: ["0%", "-100%"],
      duration: 500,
      ease: "inOutCubic",
    });
  }, [pathname]);

  return (
    <div
      id="curtain"
      aria-hidden="true"
      className="fixed inset-0 z-[60] bg-gradient-to-r from-primary via-accent to-secondary motion-reduce:hidden"
      style={{ transform: "translateY(-100%)" }}
    />
  );
}

type PageLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export function PageLink({ href, className, children }: PageLinkProps) {
  const router = useRouter();
  const leaving = useRef(false);

  return (
    <Link
      href={href}
      className={className}
      onNavigate={(e) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        // A double click must not push the page twice.
        if (leaving.current) return;
        leaving.current = true;
        animate("#curtain", {
          y: ["100%", "0%"],
          duration: 500,
          ease: "inOutCubic",
          onComplete: () => router.push(href),
        });
      }}
    >
      {children}
    </Link>
  );
}

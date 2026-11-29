"use client";

import Image from "next/image";
import Link from "next/link";
import { FC, PointerEvent, useRef } from "react";

interface HeroPortraitProps {
  src: string;
  alt: string;
}

/** Degrees the portrait leans toward the pointer at the edge of its box. */
const MAX_TILT = 12;

/**
 * The profile photo of the home page hero: it fades in from a blur, floats,
 * sits in a slowly turning gradient ring, and leans toward a mouse pointer.
 * The lean is written straight to CSS variables, so moving the pointer never
 * re-renders React. Touch pointers and reduced motion get no lean, and every
 * looping animation is `motion-safe:` only.
 */
export const HeroPortrait: FC<HeroPortraitProps> = ({ src, alt }) => {
  const tiltRef = useRef<HTMLDivElement>(null);

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--tilt-x", `${(-y * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(x * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const reset = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div
      onPointerMove={lean}
      onPointerLeave={reset}
      className="relative p-6 motion-safe:animate-portrait-in"
      style={{ animationDelay: "250ms" }}
    >
      <div className="motion-safe:animate-float">
        <div
          ref={tiltRef}
          className="group relative transition-transform duration-300 ease-out [transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]"
        >
          {/* Soft glow behind everything */}
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-gradient-to-tr from-primary-500/40 to-accent-500/40 blur-3xl opacity-50 transition-opacity duration-500 group-hover:opacity-80"
          />
          {/* Turning gradient ring, seen as the rim around the photo */}
          <div
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,theme(colors.primary.500),theme(colors.accent.500),transparent_60%,theme(colors.primary.500))] motion-safe:animate-spin-slow"
          />

          <Link href="/projects" className="relative block rounded-full">
            <Image
              width={400}
              height={400}
              src={src}
              alt={alt}
              className="relative z-10 w-64 h-64 lg:w-80 lg:h-80 object-cover rounded-full border-4 border-white dark:border-slate-900 shadow-2xl"
              priority
            />
            {/* Light that follows the pointer across the photo */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(255,255,255,0.28),transparent_55%)]"
            />
          </Link>

          {/* Decorative shapes drifting around the photo */}
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -right-6 h-24 w-24 rounded-2xl bg-accent-500/15 backdrop-blur-xl motion-safe:animate-drift"
          />
          <div
            aria-hidden="true"
            className="absolute -top-6 -left-6 h-16 w-16 rounded-full bg-primary-500/15 backdrop-blur-xl motion-safe:animate-drift"
            style={{ animationDelay: "-8s" }}
          />
        </div>
      </div>
    </div>
  );
};

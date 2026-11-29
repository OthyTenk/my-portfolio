"use client";

import Image from "next/image";
import { FC, KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { GalleryImageType } from "@/app/types";

interface ProjectGalleryProps {
  images: GalleryImageType[];
  title: string;
}

const FRAME =
  "relative aspect-video w-full overflow-hidden rounded-[2.5rem] shadow-2xl";

const ARROW =
  "absolute top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/80 text-slate-900 shadow-lg backdrop-blur transition-all hover:bg-white hover:scale-105 dark:bg-black/60 dark:text-white dark:hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The project's main image followed by its gallery, as a slider. The track is
 * a native scroll-snap container, so touch swipe and trackpad scrolling work
 * without a library; arrows, thumbnails and the arrow keys scroll it, and the
 * current slide is read back from the scroll position.
 */
export const ProjectGallery: FC<ProjectGalleryProps> = ({ images, title }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        setIndex(Math.max(0, Math.min(count - 1, i)));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  // Keep the active thumbnail in view without scrolling the page itself.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [index]);

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (i + count) % count;
      track.scrollTo({
        left: next * track.clientWidth,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [count],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  if (count === 0) {
    return (
      <div className={`${FRAME} animate-slide-up`}>
        <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400">
          No Image Available
        </div>
      </div>
    );
  }

  // A single image keeps the original full-bleed cover look.
  if (count === 1) {
    return (
      <div className={`${FRAME} animate-slide-up`}>
        <Image
          fill
          src={images[0].url}
          alt={images[0].alt || title}
          sizes="(min-width: 1152px) 1088px, 100vw"
          className="object-cover"
          priority
        />
      </div>
    );
  }

  const current = images[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      className="space-y-4 animate-slide-up"
    >
      <div className={`${FRAME} group bg-slate-100 dark:bg-slate-900`}>
        <div
          ref={trackRef}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="scrollbar-none flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline-none"
        >
          {images.map((img, i) => (
            <div
              key={`${i}-${img.url}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              className="relative h-full w-full shrink-0 snap-center"
            >
              <Image
                fill
                src={img.url}
                alt={img.alt || `${title} screenshot ${i + 1}`}
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-contain"
                priority={i === 0}
                loading={i === 0 ? undefined : Math.abs(i - index) <= 1 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous screenshot"
          className={`${ARROW} left-2 sm:left-4`}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next screenshot"
          className={`${ARROW} right-2 sm:right-4`}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <span className="pointer-events-none absolute bottom-3 right-4 sm:bottom-4 sm:right-5 rounded-full bg-black/55 px-3 py-1 text-xs font-medium tabular-nums text-white backdrop-blur">
          {index + 1} / {count}
        </span>
      </div>

      <p
        aria-live="polite"
        className="min-h-[1.5rem] px-2 text-center text-sm text-slate-500 dark:text-slate-400"
      >
        {current.caption || current.alt || ""}
      </p>

      <div
        ref={thumbsRef}
        className="scrollbar-none flex gap-3 overflow-x-auto p-1.5"
      >
        {images.map((img, i) => (
          <button
            key={`${i}-${img.url}`}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show screenshot ${i + 1}${img.caption ? `: ${img.caption}` : ""}`}
            aria-current={i === index}
            className={`relative aspect-video w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 transition-all dark:bg-slate-800 sm:w-32 ${
              i === index
                ? "ring-2 ring-primary-500 ring-offset-2 ring-offset-white dark:ring-offset-[#030712]"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              fill
              src={img.url}
              alt=""
              sizes="128px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
};

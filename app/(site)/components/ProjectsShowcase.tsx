"use client";

import Link from "next/link";
import {
  FC,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ProjectType } from "@/app/types";
import { ProjectCard } from "./ProjectCard";

/** How long each set of projects stays before the next slides in, ms. */
const ROTATE_MS = 5000;

/** Cards in the row at most; CSS shows fewer on narrower screens. */
const MAX_IN_VIEW = 3;

const WIDE = "(min-width: 1024px)";
const MEDIUM = "(min-width: 640px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const subscribeTo = (queries: string[]) => (onChange: () => void) => {
  const lists = queries.map((query) => window.matchMedia(query));
  for (const list of lists) list.addEventListener("change", onChange);
  return () => {
    for (const list of lists) list.removeEventListener("change", onChange);
  };
};

/**
 * How many cards the grid shows at this width, so a step moves on by exactly
 * what is in view. The server answers with the widest; it decides no layout
 * (CSS hides the cards a narrow screen has no room for), only how far a step goes.
 */
const useInView = () =>
  useSyncExternalStore(
    subscribeTo([WIDE, MEDIUM]),
    () =>
      window.matchMedia(WIDE).matches
        ? 3
        : window.matchMedia(MEDIUM).matches
          ? 2
          : 1,
    () => MAX_IN_VIEW,
  );

const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeTo([REDUCED_MOTION]),
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

const ICON_BUTTON =
  "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/60 text-slate-700 backdrop-blur transition-colors hover:border-primary-500/50 hover:text-primary-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200";

interface ProjectsShowcaseProps {
  projects: ProjectType[];
}

/**
 * The projects, newest first, a few at a time: the next set slides in every
 * few seconds, and "All projects" opens the full list. Modelled on the
 * keyboards row of typingboo.com's home page, and it moves as little as it can:
 * - It holds still while the pointer or focus is in it, while it is off
 *   screen, and from the moment the pause button is pressed.
 * - With reduced motion asked for it does not turn by itself, and the arrows
 *   swap the cards without sliding them.
 * - The row always holds three cards; a phone hides two with CSS rather than
 *   the server guessing its width, so nothing jumps when the page hydrates.
 * The set wraps round the list, so every step shows a full row.
 */
export const ProjectsShowcase: FC<ProjectsShowcaseProps> = ({ projects }) => {
  const inView = useInView();
  const reducedMotion = useReducedMotion();
  const count = projects.length;
  const turns = count > inView;

  const [start, setStart] = useState(0);
  /** Which way the last step went, for the side the cards come in from;
   *  null until the first step, so the row does not slide in on load. */
  const [direction, setDirection] = useState<1 | -1 | null>(null);
  /** The visitor's pause or play; until they press it, reduced motion decides. */
  const [chosen, setChosen] = useState<boolean | null>(null);
  const playing = chosen ?? !reducedMotion;
  const [held, setHeld] = useState({ pointer: false, focus: false });
  const [onScreen, setOnScreen] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  const step = (by: 1 | -1) => {
    setDirection(by);
    setStart((current) => (((current + by * inView) % count) + count) % count);
  };

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!turns || !playing || !onScreen || held.pointer || held.focus) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setStart((current) => (current + inView) % count);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [turns, playing, onScreen, held, inView, count]);

  const shown = useMemo(
    () =>
      Array.from(
        { length: Math.min(MAX_IN_VIEW, count) },
        (_, offset) => projects[(start + offset) % count],
      ),
    [projects, start, count],
  );

  if (count === 0) return null;

  return (
    <section className="py-12 border-t border-slate-200 dark:border-white/10">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white text-balance">
            Recent Projects
          </h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400 text-pretty">
            Newest first, a few at a time — open one for the full story.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {turns && (
            <>
              <button
                type="button"
                className={ICON_BUTTON}
                onClick={() => step(-1)}
                aria-label="Previous projects"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                className={ICON_BUTTON}
                onClick={() => setChosen(!playing)}
                aria-label={playing ? "Pause rotation" : "Resume rotation"}
              >
                {playing ? (
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5v14M15 5v14"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className={ICON_BUTTON}
                onClick={() => step(1)}
                aria-label="Next projects"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}
          <Link
            href="/projects"
            className="ml-1 inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white/60 px-4 text-sm font-medium text-slate-700 backdrop-blur transition-colors hover:border-primary-500/50 hover:text-primary-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            All projects
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>

      <div
        ref={rowRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Recent projects"
        onPointerEnter={() => setHeld((h) => ({ ...h, pointer: true }))}
        onPointerLeave={() => setHeld((h) => ({ ...h, pointer: false }))}
        onFocus={() => setHeld((h) => ({ ...h, focus: true }))}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setHeld((h) => ({ ...h, focus: false }));
        }}
      >
        {/* Polite only while it stands still: a row that turns by itself
            would otherwise read itself out every few seconds. */}
        <ul
          key={start}
          aria-live={playing ? "off" : "polite"}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {shown.map((project, offset) => (
            <li
              key={project._id}
              style={{ animationDelay: `${offset * 90}ms` }}
              className={[
                offset === 1 ? "max-sm:hidden" : "",
                offset === 2 ? "max-lg:hidden" : "",
                direction === 1 && !reducedMotion
                  ? "animate-slide-in-right"
                  : "",
                direction === -1 && !reducedMotion
                  ? "animate-slide-in-left"
                  : "",
              ].join(" ")}
            >
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

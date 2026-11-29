"use client";

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ThemeSwitcher } from "./ThemeSwitcher";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

/** A project page like `/projects/zoogloy` still counts as Projects. */
const isActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);

// The component is rendered on the server too, where useLayoutEffect warns.
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

type Box = { left: number; width: number; visible: boolean };
const HIDDEN: Box = { left: 0, width: 0, visible: false };

/**
 * The site navigation.
 * - One pill slides behind the links: it follows the pointer (or keyboard
 *   focus) and settles back on the current page, fading between the neutral
 *   hover colour and the brand colour of the active link on the way.
 * - A gradient underline springs to the current page when the route changes.
 * - Once the page scrolls, the bar tightens, its shadow deepens, and a thin
 *   gradient line along its bottom edge shows how far down the page you are.
 * - On phones the menu button morphs into a cross and the menu eases in, its
 *   links one after another; following a link closes it.
 * Movement is `motion-safe:` only or switched off under reduced motion; the
 * colour changes stay, as they are not motion.
 */
export const Navbar = () => {
  const pathname = usePathname() || "/";
  const activeIndex = navLinks.findIndex((link) =>
    isActive(pathname, link.href),
  );

  // --- scroll state and progress -------------------------------------------
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 8);
      if (progressRef.current) {
        const progress = max > 0 ? Math.min(1, y / max) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  // --- sliding pill and underline ------------------------------------------
  const listRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const target = hovered ?? (activeIndex >= 0 ? activeIndex : null);
  const [pill, setPill] = useState<Box>(HIDDEN);
  const [underline, setUnderline] = useState<Box>(HIDDEN);
  /** False until the first measurement is on screen, so nothing slides in from 0. */
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const boxOf = (index: number | null): Box => {
      const el = index === null ? null : linkRefs.current[index];
      return el
        ? { left: el.offsetLeft, width: el.offsetWidth, visible: true }
        : HIDDEN;
    };
    setPill(boxOf(target));
    setUnderline(boxOf(activeIndex >= 0 ? activeIndex : null));
  }, [target, activeIndex]);

  useIsomorphicLayoutEffect(measure, [measure]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Link widths change when the web font arrives or the window resizes.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [measure]);

  const pillOnActive = target !== null && target === activeIndex;
  const slide = ready
    ? "transition-[transform,width,opacity,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-[opacity,background-color]"
    : "";

  return (
    <Disclosure as="nav" className="sticky top-0 z-50">
      {({ open, close }) => (
        <div
          className={`mx-4 transition-[margin] duration-500 ease-out motion-safe:animate-nav-in ${
            scrolled ? "mt-2" : "mt-4"
          }`}
        >
          <div
            className={`relative max-w-6xl mx-auto glass rounded-2xl transition-[box-shadow,background-color,border-color] duration-500 ${
              scrolled
                ? "shadow-xl shadow-black/10 dark:shadow-black/40 border-slate-200/70 dark:border-white/10"
                : "shadow-lg shadow-black/5"
            }`}
          >
            <div
              className={`flex justify-between px-4 sm:px-6 transition-[height] duration-500 ease-out ${
                scrolled ? "h-14" : "h-16"
              }`}
            >
              <div className="flex justify-between w-full">
                <div className="flex items-center">
                  <Link
                    href="/"
                    onClick={() => close()}
                    className="group flex items-center gap-1"
                  >
                    <div className="text-2xl font-display font-bold tracking-tight transition-transform duration-300 group-hover:scale-[1.04]">
                      ver
                      {/* The gradient slides across on hover */}
                      <span className="bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500 bg-[length:200%_100%] bg-left bg-clip-text text-transparent transition-[background-position] duration-700 ease-out group-hover:bg-right">
                        41
                      </span>
                    </div>
                  </Link>
                </div>

                <div className="hidden sm:ml-6 sm:flex sm:items-center">
                  <div
                    ref={listRef}
                    className="relative flex items-center gap-1"
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Sliding pill */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 rounded-lg ${slide} ${
                        pillOnActive
                          ? "bg-primary-50 dark:bg-primary-900/30"
                          : "bg-slate-100 dark:bg-slate-800/80"
                      }`}
                      style={{
                        transform: `translateX(${pill.left}px)`,
                        width: pill.width,
                        opacity: pill.visible ? 1 : 0,
                      }}
                    />
                    {/* Underline of the current page */}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 ${
                        ready
                          ? "transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-opacity"
                          : ""
                      }`}
                      style={{
                        transform: `translateX(${underline.left + underline.width * 0.25}px)`,
                        width: underline.width * 0.5,
                        opacity: underline.visible ? 1 : 0,
                      }}
                    />

                    {navLinks.map((link, index) => {
                      const active = index === activeIndex;
                      return (
                        <Link
                          key={link.href}
                          ref={(el) => {
                            linkRefs.current[index] = el;
                          }}
                          href={link.href}
                          prefetch
                          aria-current={active ? "page" : undefined}
                          onMouseEnter={() => setHovered(index)}
                          onFocus={() => setHovered(index)}
                          onBlur={() => setHovered(null)}
                          className={`relative z-10 h-10 flex items-center px-3 text-sm font-medium rounded-lg transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 ${
                            active
                              ? "text-primary-600 dark:text-primary-400"
                              : hovered === index
                                ? "text-slate-900 dark:text-white"
                                : "text-slate-600 dark:text-slate-400"
                          }`}
                        >
                          {link.name}
                        </Link>
                      );
                    })}
                  </div>

                  <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-3 transition-colors duration-500" />
                  <ThemeSwitcher />
                </div>
              </div>

              <div className="-mr-2 flex items-center sm:hidden space-x-2">
                <ThemeSwitcher />
                <DisclosureButton className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 transition-colors duration-300">
                  <span className="sr-only">
                    {open ? "Close main menu" : "Open main menu"}
                  </span>
                  {/* Three bars that fold into a cross */}
                  <span aria-hidden="true" className="relative block h-4 w-5">
                    {[
                      open ? "top-[7px] rotate-45" : "top-0",
                      open ? "top-[7px] scale-x-0 opacity-0" : "top-[7px]",
                      open ? "top-[7px] -rotate-45" : "top-[14px]",
                    ].map((state, i) => (
                      <span
                        key={i}
                        className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${state}`}
                      />
                    ))}
                  </span>
                </DisclosureButton>
              </div>
            </div>

            {/* How far down the page you are */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-4 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-opacity duration-500 ${
                scrolled ? "opacity-100" : "opacity-0"
              }`}
              ref={progressRef}
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <DisclosurePanel
            transition
            className="sm:hidden mt-2 origin-top transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[closed]:-translate-y-2 data-[closed]:scale-95 data-[closed]:opacity-0 motion-reduce:transition-opacity"
          >
            <div className="glass rounded-2xl p-2 shadow-xl shadow-black/5">
              {navLinks.map((link, index) => {
                const active = index === activeIndex;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch
                    onClick={() => close()}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors duration-300 motion-safe:animate-blur-in ${
                      active
                        ? "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                    style={{ animationDelay: `${60 + index * 60}ms` }}
                  >
                    {link.name}
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
                    )}
                  </Link>
                );
              })}
            </div>
          </DisclosurePanel>
        </div>
      )}
    </Disclosure>
  );
};

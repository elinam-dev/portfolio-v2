"use client";

// Motion pieces, adapted from patterns popular on 21st.dev:
// - TextRotate (rotating words with a per-letter stagger)
// - ScrollCard (Container Scroll Animation: a tilted screen that flattens as you scroll)
// - Reveal (fade-up on entering the viewport)
// All of them fall back to a still state when the visitor prefers reduced motion.

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function TextRotate({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const word = words[i];
  return (
    <span className="rotate" aria-live="off">
      {/* Screen readers get the full list once, not a moving target. */}
      <span className="sr">{words.join(", ")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="rotate-word" aria-hidden="true">
          {word.split("").map((ch, k) => (
            <motion.span
              key={k}
              className="rotate-ch"
              initial={reduce ? { opacity: 0 } : { y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: "-105%", opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 380, delay: reduce ? 0 : k * 0.018 }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function ScrollCard({ title, children, after }: { title: ReactNode; children: ReactNode; after?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <div ref={ref} className="scrollcard">
      {title}
      <motion.div className="screen" style={reduce ? undefined : { rotateX, scale }}>
        {children}
      </motion.div>
      {after}
    </div>
  );
}

export function Reveal({ children, delay = 0, as = "div", className }: { children: ReactNode; delay?: number; as?: "div" | "li"; className?: string }) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </M>
  );
}

export function AccraClock() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Accra" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t ?? "--:--"} GMT</span>;
}

// Live screenshot of a site, with a typed fallback if the screenshot service fails.
export function SiteShot({ url, label, fallback }: { url: string; label: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // If the image failed before React hydrated, onError never fires: check once on mount.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  const src = `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1440&viewport.height=900`;
  if (failed) return <>{fallback}</>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={img}
      src={src}
      alt={`Screenshot of ${label}`}
      loading="lazy"
      className="shot"
      onError={() => setFailed(true)}
      onLoad={(e) => {
        if ((e.currentTarget as HTMLImageElement).naturalWidth < 400) setFailed(true);
      }}
    />
  );
}

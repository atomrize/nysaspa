"use client";

import { useEffect } from "react";

/** One observer for every .reveal / .rise / .arch-reveal / .wipe-reveal / [data-reveal] on the page. */
export default function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ".reveal, .rise, .arch-reveal, .wipe-reveal, [data-reveal]"
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Splits text into words that rise into view. */
export function Rise({
  text,
  className = "",
  delay = 0,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const words = text.split(" ");
  return (
    <Tag className={`rise ${className}`} style={{ ["--d" as string]: `${delay}ms` }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span style={{ ["--i" as string]: i }}>{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

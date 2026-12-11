"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

// Not exported: Reveal is its only user, and the tests go through Reveal.
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    // Reduced motion: never hide anything, so the content is just there.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Hide only what is below the viewport, and only after mount: the server
    // HTML has nothing hidden, so without JS the content is just there.
    if (element.getBoundingClientRect().top > window.innerHeight) {
      setHidden(true);
      // Reveal once: after the first intersection the observer has no more
      // work to do, so it disconnects.
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHidden(false);
          observer.disconnect();
        }
      });
      observer.observe(element);
      return () => observer.disconnect();
    }
  }, []);

  return { ref, hidden };
}

// Whole strings, not built pieces: Tailwind finds classes by scanning the source.
const wrapperClass =
  "transition-[opacity,translate] duration-500 ease-out data-[reveal=hidden]:translate-y-4 data-[reveal=hidden]:opacity-0";
// With `stagger` the wrapper stays still: it only carries data-reveal, and the
// children react to it through this named group.
const staggerClass = "group/reveal";

export default function Reveal({
  children,
  stagger = false,
}: {
  children: ReactNode;
  stagger?: boolean;
}) {
  const { ref, hidden } = useReveal();

  return (
    // Tailwind v4's translate-y-* sets the CSS `translate` property, not
    // `transform`, so the transition must list `translate`.
    <div
      ref={ref}
      data-reveal={hidden ? "hidden" : undefined}
      className={stagger ? staggerClass : wrapperClass}
    >
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

type MenuNavProps = {
  label: string;
  links: { id: string; title: string }[];
};

export default function MenuNav({ label, links }: MenuNavProps) {
  const [activeId, setActiveId] = useState(links[0]?.id);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());

  useEffect(() => {
    // A section is "current" while it crosses a thin band near the top of the
    // viewport, just under the sticky bar.
    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.find((entry) => entry.isIntersecting);
        if (entering) {
          setActiveId(entering.target.id);
        }
      },
      { rootMargin: "-64px 0px -70% 0px" },
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    // block: "nearest" moves only the bar sideways; the page doesn't jump.
    if (activeId) {
      linkRefs.current
        .get(activeId)
        ?.scrollIntoView({ inline: "center", block: "nearest" });
    }
  }, [activeId]);

  return (
    <nav
      aria-label={label}
      className="sticky top-0 z-10 border-b border-ink/10 bg-surface"
    >
      {/* Auto margins on the first and last item centre the row when it fits and,
          unlike justify-center, don't cut off the start when it overflows. */}
      <ul className="flex overflow-x-auto px-10 [scrollbar-width:none] [&>li:first-child]:ml-auto [&>li:last-child]:mr-auto [&::-webkit-scrollbar]:hidden">
        {links.map(({ id, title }) => (
          <li key={id} className="shrink-0 px-6">
            <a
              href={`#${id}`}
              ref={(element) => {
                if (element) {
                  linkRefs.current.set(id, element);
                } else {
                  linkRefs.current.delete(id);
                }
              }}
              aria-current={id === activeId ? "true" : undefined}
              className={`block rounded-sm border-b-2 py-4 text-xs uppercase tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset ${
                id === activeId
                  ? "border-accent text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
      {/* Hints that the row scrolls sideways. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-surface to-transparent"
      />
    </nav>
  );
}

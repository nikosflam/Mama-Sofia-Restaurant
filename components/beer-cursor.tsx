"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import beer from "@/src/assets/icons/beer.svg";

// How far down and right of the pointer the beer sits, in px.
const OFFSET = 16;
// Share of the remaining distance covered each frame.
const EASING = 0.2;

// Nothing to subscribe to: the queries are not watched, so a settings change
// needs a reload.
const subscribe = () => () => {};

const isEnabled = () =>
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Must never sit inside Reveal or anything with transform/translate: `fixed`
// would then be relative to that element instead of the viewport.
export default function BeerCursor() {
  // matchMedia only exists in the browser. The third argument is the answer for
  // the server and for hydration, so both render nothing and always match.
  const enabled = useSyncExternalStore(subscribe, isEnabled, () => false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    // Plain variables, not state: they change every frame and must not
    // re-render.
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0; // 0 means no frame is scheduled

    function draw() {
      element!.style.transform = `translate3d(${current.x + OFFSET}px, ${current.y + OFFSET}px, 0)`;
    }

    function step() {
      current.x += (target.x - current.x) * EASING;
      current.y += (target.y - current.y) * EASING;

      const settled =
        Math.abs(target.x - current.x) < 0.5 &&
        Math.abs(target.y - current.y) < 0.5;
      if (settled) {
        Object.assign(current, target);
        frame = 0;
      } else {
        frame = requestAnimationFrame(step);
      }
      draw();
    }

    function handleMove(event: PointerEvent) {
      // A touchscreen laptop passes the fine-pointer check, but taps must not
      // move the beer.
      if (event.pointerType !== "mouse") {
        return;
      }
      target.x = event.clientX;
      target.y = event.clientY;

      // Hidden (first move, or back in the window): jump there, don't fly in.
      if (!element!.hasAttribute("data-visible")) {
        Object.assign(current, target);
        draw();
        element!.setAttribute("data-visible", "");
      } else if (!frame) {
        frame = requestAnimationFrame(step);
      }
    }

    // No relatedTarget: the pointer went nowhere in the page, it left the window.
    function handleOut(event: PointerEvent) {
      if (!event.relatedTarget) {
        element!.removeAttribute("data-visible");
      }
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerout", handleOut);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerout", handleOut);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 opacity-0 transition-opacity data-[visible]:opacity-100"
    >
      <Image src={beer} alt="" width={32} height={32} />
    </div>
  );
}

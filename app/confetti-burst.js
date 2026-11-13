"use client";

import { useEffect, useState } from "react";

export default function ConfettiBurst() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [show, setShow] = useState(false);
  const [Confetti, setConfetti] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let idleId;
    let timeoutId;

    function updateSize() {
      setSize({
        width: document.documentElement.clientWidth,
        height: document.documentElement.clientHeight,
      });
    }

    updateSize();
    window.addEventListener("resize", updateSize);

    function start() {
      import("react-confetti").then((mod) => {
        if (!cancelled) {
          setConfetti(() => mod.default);
          setShow(true);
        }
      });
    }

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(start, 200);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", updateSize);

      if (idleId !== undefined) {
        window.cancelIdleCallback(idleId);
      }

      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!show || !Confetti || size.width === 0) {
    return null;
  }

  return (
    <div className="confetti-layer" aria-hidden="true">
      <Confetti
        width={size.width}
        height={size.height}
        recycle={false}
        numberOfPieces={140}
        gravity={0.28}
        style={{ position: "absolute", inset: 0 }}
        onConfettiComplete={() => setShow(false)}
      />
    </div>
  );
}

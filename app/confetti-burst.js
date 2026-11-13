"use client";

import { useEffect, useState } from "react";

export default function ConfettiBurst() {
  const [frame, setFrame] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let idleId;
    let timeoutId;

    function start() {
      if (cancelled) {
        return;
      }

      import("react-confetti").then((mod) => {
        if (cancelled) {
          return;
        }

        setFrame({
          Confetti: mod.default,
          width: document.documentElement.clientWidth,
          height: document.documentElement.clientHeight,
        });
      });
    }

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(start, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(start, 200);
    }

    return () => {
      cancelled = true;

      if (idleId !== undefined) {
        window.cancelIdleCallback(idleId);
      }

      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!frame) {
    return null;
  }

  const { Confetti, width, height } = frame;

  return (
    <div className="confetti-layer" aria-hidden="true">
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={140}
        gravity={0.28}
        style={{ position: "absolute", inset: 0 }}
        onConfettiComplete={() => setFrame(null)}
      />
    </div>
  );
}

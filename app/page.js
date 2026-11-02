"use client";

import { useEffect, useState } from "react";

const NAMES = [
  "Marcio",
  "Carolina",
  "Joaquim",
  "Mario",
  "Luigi",
  "Nutela",
  "Tapioca",
];

function waitForVoices() {
  return new Promise((resolve) => {
    if (speechSynthesis.getVoices().length > 0) {
      resolve();
      return;
    }

    const onVoicesChanged = () => {
      if (speechSynthesis.getVoices().length > 0) {
        speechSynthesis.removeEventListener("voiceschanged", onVoicesChanged);
        resolve();
      }
    };

    speechSynthesis.addEventListener("voiceschanged", onVoicesChanged);

    setTimeout(() => {
      speechSynthesis.removeEventListener("voiceschanged", onVoicesChanged);
      resolve();
    }, 2500);
  });
}

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let voicesReady = false;
    let current = 0;

    function updateProgress(value) {
      current = Math.max(current, Math.min(100, Math.round(value)));
      if (!cancelled) setProgress(current);
    }

    const voicesPromise = waitForVoices().then(() => {
      voicesReady = true;
    });

    const progressPromise = new Promise((resolve) => {
      const start = performance.now();

      function tick(now) {
        if (cancelled) return resolve();

        const ratio = Math.min((now - start) / 2200, 1);
        updateProgress(voicesReady ? 100 : Math.min(90, ratio * 90));

        if (current >= 100) {
          resolve();
          return;
        }

        requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });

    (async () => {
      await Promise.all([progressPromise, voicesPromise]);
      if (cancelled) return;

      const completeStart = performance.now();
      await new Promise((resolve) => {
        function complete(now) {
          if (cancelled) return resolve();
          const t = Math.min((now - completeStart) / 350, 1);
          updateProgress(90 + t * 10);
          if (t < 1) requestAnimationFrame(complete);
          else resolve();
        }
        requestAnimationFrame(complete);
      });

      if (cancelled) return;
      updateProgress(100);
      setReady(true);
      requestAnimationFrame(() => {
        if (!cancelled) setVisible(true);
      });
      setTimeout(() => {
        if (!cancelled) setShowLoading(false);
      }, 700);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  function speak(name) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(name);
    utterance.lang = "pt-BR";
    speechSynthesis.speak(utterance);
  }

  return (
    <>
      {showLoading && (
        <div
          className={`loading${ready ? " hidden" : ""}`}
          aria-live="polite"
          aria-busy={!ready}
        >
          <span className="loading-message">Aguarde...</span>
          <span className="loading-percent">{progress}%</span>
        </div>
      )}

      <ul className={visible ? "visible" : undefined} hidden={!ready}>
        {NAMES.map((name) => (
          <li key={name} onMouseEnter={() => speak(name)}>
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}

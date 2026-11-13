"use client";

import dynamic from "next/dynamic";

const ConfettiBurst = dynamic(() => import("./confetti-burst"), {
  ssr: false,
});

export default function ConfettiBurstLazy() {
  return <ConfettiBurst />;
}

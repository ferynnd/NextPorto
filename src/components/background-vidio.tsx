"use client";
import React from "react";
import { useTheme } from "next-themes";

export default function BackgroundVideo() {
  const { resolvedTheme } = useTheme();

  // Perbaiki path video, Next.js public asset tidak perlu '/public'
  const videoSrc =
    resolvedTheme === "dark"
      ? "/darkvid.mp4"
      : "/lightvid.mp4";

  return (
    <div className="fixed inset-0 -z-10">
      <video
        key={videoSrc} // reload saat ganti mode
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
        Browser Anda tidak mendukung video.
      </video>
      {/* Overlay opsional untuk efek gelap */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 pointer-events-none" />
    </div>
  );
}

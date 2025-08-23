"use client";

import React from "react";
import portfolios from "@/data/portfolio.js";
import Image from "next/image";

// Helper: default style for techs if not specified
const techStyles: Record<string, string> = {
  "Laravel": "bg-red-700 text-red-200",
  "Bootstrap": "bg-purple-700 text-purple-200",
  "Next.js": "bg-black text-white",
  "Tailwind CSS": "bg-cyan-600 text-cyan-100",
  "React": "bg-blue-600 text-blue-100",
  "Node.js": "bg-green-700 text-green-100",
  "MongoDB": "bg-green-900 text-green-200",
  "PHP": "bg-indigo-700 text-indigo-100",
  "MySQL": "bg-blue-900 text-blue-200",
  "Vue": "bg-green-500 text-white",
  "Express.js": "bg-gray-800 text-gray-100",
  "Kotlin": "bg-cyan-600 text-cyan-100",
};

export default function portfoliosSection() {
  return (
    <section id="portfolio" className="dark:bg-black/80 bg-white/80 rounded-tr-3xl  rounded-b-3xl p-10 mb-6 text-black dark:text-white  backdrop-blur">
      <h2 className="text-3xl font-bold mb-8 text-start">Portfolio's</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {portfolios.map((portfolio, idx) => (
          <div
            key={idx}
            className="group bg-transparent rounded-2xl transition-all duration-300 overflow-hidden flex flex-col relative"
          >
            <div className="relative w-full h-48 rounded-xl bg-gray-100 dark:bg-gray-900 overflow-hidden">
              <Image
                src={portfolio.image}
                alt={portfolio.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="object-cover w-full h-full rounded-xl group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              {/* Overlay green-500 on hover */}
              <div className="pointer-events-none absolute inset-0 bg-green-500/0 group-hover:bg-green-600/20 transition-all duration-300 ease-in-out z-10"></div>
              <div className="absolute top-2 right-2 flex gap-2 z-20">
                {portfolio.preview && (
                  <a
                    href={portfolio.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/80 dark:bg-black/60 rounded-full p-2 hover:bg-primary hover:text-white transition"
                    title="Live Preview"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14 3h7v7m0 0L10 21l-7-7L21 3z"
                      />
                    </svg>
                  </a>
                )}
                {portfolio.sc && (
                  <a
                    href={portfolio.sc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/80 dark:bg-black/60 rounded-full p-2 hover:bg-primary hover:text-white transition"
                    title="Source Code"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0C5.371 0 0 5.371 0 12c0 5.303 3.438 9.8 8.205 11.387.6.111.82-.261.82-.577 0-.285-.011-1.04-.017-2.042-3.338.726-4.042-1.611-4.042-1.611-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.419-1.305.762-1.606-2.665-.304-5.466-1.332-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.019.005 2.047.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.625-5.475 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .319.216.694.825.576C20.565 21.796 24 17.299 24 12c0-6.629-5.371-12-12-12z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
            <div className="flex flex-col flex-1 py-5">
              <h3 className="text-2xl font-bold mb-2 transition-colors duration-200 hover:text-green-500 hover:underline">{portfolio.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-s m mb-4 flex-1">{portfolio.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {portfolio.techstack.map((tech, i) => {
                  // tech is always {name, style}
                  const name = tech.name;
                  const style = tech.style || techStyles[name] || "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-200";
                  return (
                    <span
                      key={i}
                      className={`px-2 py-0.5 text-xs rounded font-medium transition-colors duration-200 shadow-sm ${style}`}
                    >
                      {name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import React from "react";
import techstacks from "@/data/tech-stack.js";
import Image from "next/image";


export default function TechStackSection() {
  return (
    <section id="techstack" className="dark:bg-black/80 bg-white/80 rounded-tl-3xl rounded-br-3xl p-10 mb-6 text-black dark:text-white shadow-lg backdrop-blur">
      <h2 className="text-3xl font-bold mb-8 text-start">Techstack's</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
        {techstacks.map((stack, index) => (
          <div key={index} className="card">
            <span className="blob bg-green-500"></span>
            <div className="bg border-2 border-gray-200 dark:bg-black/80 bg-white/80"></div>
            <Image
              src={stack.image}
              alt={stack.name}
              width={48}
              height={48}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-16 md:h-16 lg:w-16 lg:h-16"
              style={{ zIndex: 3, objectFit: 'contain', marginBottom: 8, position: 'relative' }}
            />
            <span style={{ zIndex: 3, position: 'relative', fontSize: 14, fontWeight: 500 }}>{stack.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

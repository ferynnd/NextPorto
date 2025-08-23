"use client";

import React from "react";
import socials from "@/data/socials.js";

// Helper function to render icons based on icon name
const renderIcon = (iconName: string) => {
  switch (iconName) {
    case "linkedin":
      return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/>
        </svg>
      );
    case "github":
      return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.371 0 0 5.371 0 12c0 5.303 3.438 9.8 8.205 11.387.6.111.82-.261.82-.577 0-.285-.011-1.04-.017-2.042-3.338.726-4.042-1.611-4.042-1.611-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.419-1.305.762-1.606-2.665-.304-5.466-1.332-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.019.005 2.047.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.625-5.475 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .319.216.694.825.576C20.565 21.796 24 17.299 24 12c0-6.629-5.371-12-12-12z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      );
    default:
      return null;
  }
};

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-white/80 dark:bg-black/80 text-black dark:text-white py-8 px-4 rounded-3xl mb-7 shadow-lg transition-colors duration-500">
      <div className="lg:text-9xl text-8xl font-extrabold mb-8 tracking-tighter text-center select-none" style={{ letterSpacing: '-0.10em' }}>
        ferynnd
      </div>
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center">
        {/* Social Media Icons */}
        <div className="flex gap-6 mb-6">
          {socials.map((s) => (
            <a
              key={s.title}
              href={s.href}
              className={`
                w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all duration-300
                group scale-100 hover:scale-110 active:scale-95 focus:outline-none
                bg-white text-black dark:bg-black dark:text-white
                hover:border-green-500 hover:text-green-500 dark:hover:text-green-500
                border-2 border-transparent
                focus-visible:ring-2 focus-visible:ring-green-500
              `}
              title={s.title}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={0}
            >
              <span className="sr-only">{s.title}</span>
              {renderIcon(s.icon)}
            </a>
          ))}
        </div>
        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-black dark:text-white transition-colors duration-300">
            &copy; {new Date().getFullYear()} <span className="font-semibold hover:text-green-500 transition-colors duration-200">Ferynnd</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
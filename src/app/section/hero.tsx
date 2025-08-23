"use client";

import React from "react";
import RotatingText from "@/TextAnimations/RotatingText/RotatingText";
import CountUp from "@/TextAnimations/CountUp/CountUp";
import portofolios from "@/data/portfolio.js";
import techstacks from "@/data/tech-stack.js";

export default function HeroSection() {
  return (
    <section id="profile" className="dark:bg-black/80 bg-white/80 h-[calc(100%-22%)] flex flex-col justify-evenly rounded-tr-3xl p-10 mb-6 text-black dark:text-white shadow-lg backdrop-blur">
      {/* Intro */}
      <p className="lg:text-xl text-lg mb-4 flex gap-2">
        Hello, I'm{" "}
        <span className="inline-block">
          <RotatingText
            texts={['Ferry Fernando', 'a Software Engineer', 'a Fullstack Developer']}
            mainClassName="inline-block text-green-500 font-medium overflow-hidden"
            staggerFrom="first"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-120%" }}
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden"
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            rotationInterval={3500}
            auto
            loop
          />
        </span>
      </p>


      {/* Heading */}
      {/* Animated swipe-in text for heading */}
      <h1 className="lg:text-4xl text-2xl md:text-5xl font-bold leading-tight mb-4 flex flex-wrap gap-2">
        <span className="inline-block overflow-hidden">
          <span
            className="inline-block animate-swipe-in"
            style={{
              animationDelay: "0.1s",
              animationFillMode: "both",
            }}
          >
            Software Engineer
          </span>
        </span>
        <span className="inline-block overflow-hidden">
          <span
            className="inline-block animate-swipe-in"
            style={{
              animationDelay: "0.3s",
              animationFillMode: "both",
            }}
          >
            and
          </span>
          <span
            className="bg-green-500/30 px-4 py-1 rounded-3xl text-green-500 inline-block animate-swipe-in"
            style={{
              animationDelay: "0.5s",
              animationFillMode: "both",
            }}
          >
            Tech Enthusiast
          </span>
        </span>
        <span
          className="inline-block animate-swipe-in"
          style={{
            animationDelay: "0.7s",
            animationFillMode: "both",
          }}
        >
          Based in Indonesia
        </span>
      </h1>

      {/* Deskripsi */}
      <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-3xl">
        More than just a Software Engineer — I’m a creator at the intersection of technology, 
        design, and business. I transform concepts into digital products that are functional, 
        aesthetically refined, and strategically impactful.
      </p>

      {/* Statistik */}
      <div className="flex flex-wrap gap-8">
        <div>
          <span className="text-4xl font-bold text-green-500">
            <CountUp
              from={0}
              to={portofolios.length}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />
          </span>
          {/* <p className="text-4xl font-bold text-green-500">10</p> */}
          <p className="text-gray-500 dark:text-gray-400 text-sm">Completed Projects</p>
        </div>
        <div>
          <span className="text-4xl font-bold text-green-500">
          <CountUp
            from={0}
            to={2}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text"
          />+
          </span>
          {/* <p className="text-4xl font-bold text-green-500">1+</p> */}
          <p className="text-gray-500 dark:text-gray-400 text-sm">Years of Experience</p>
        </div>
        <div>
          <span className="text-4xl font-bold text-green-500">
            <CountUp
              from={0}
              to={techstacks.length}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />
          </span>
          {/* <p className="text-4xl font-bold text-green-500">10+</p> */}
          <p className="text-gray-500 dark:text-gray-400 text-sm">Tech Stacks</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Linkedin, Github, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ProfileCard() {
  return (
    <div className="dark:bg-black/80 bg-white/80 rounded-3xl rounded-tr-none p-6 lg:w-[calc(100%-32px)] lg:mr-auto mx-auto w-full md:w-full  text-center text-black dark:text-white shadow-lg backdrop-blur">
      {/* Foto */}
      <div className="overflow-hidden rounded-2xl mb-6">
        <Image
          src="/image-profile.jpg"
          alt="Profile"
          width={320}
          height={320}
          className="w-full h-96 object-cover grayscale-50"
        />
      </div>

      {/* Job Title */}
      <p className="text-xs tracking-[0.2em] dark:text-white text-black mb-1">
        SOFTWARE ENGINEER
      </p>

      {/* Nama */}
      <h2 className="text-2xl font-bold mb-4 dark:text-white text-black">Ferry Fernando</h2>

      {/* Social Icons */}
      <div className="flex justify-center gap-3 mb-6">
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full dark:bg-black/50 bg-gray-100 text-black dark:text-white  hover:text-green-500 dark:hover:text-green-500"
        >
          <Linkedin size={18} />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full dark:bg-black/50 bg-gray-100 text-black dark:text-white  hover:text-green-500 dark:hover:text-green-500"
        >
          <Instagram size={18} />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full dark:bg-black/50 bg-gray-100 text-black dark:text-white  hover:text-green-500 dark:hover:text-green-500"
        >
          <Github size={18} />
        </Button>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 divide-x divide-gray-700 border-t border-gray-700">
        <a
          href="/cv.pdf"
          download
          className="py-3 text-sm font-semibold hover:text-green-500 transition block text-center"
        >
          Download CV
        </a>
        <a
          href="mailto:ferynnd@proton.me"
          className="py-3 text-sm font-semibold hover:text-green-500 transition block text-center"
        >
          Contact Me
        </a>
      </div>
    </div>
  );
}

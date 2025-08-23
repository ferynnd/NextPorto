"use client"
import Image from "next/image";
import { cn } from "@/lib/utils";
import SideNavbar from "@/components/navigation"
import ProfileCard from "./section/profile-card";
import HeroSection  from "./section/hero";
import TechStackSection from "./section/tech-stack";
import ProjectsSection from "./section/project";
// import ContactSection from "./section/contact";
import BackToTopButton from "@/components/backtotop";
import Footer from "./section/footer";

export default function Home() {
  return (
    <>
      <div className="lg:w-[90%] md:w-[95%] sm:w-[98%] mx-auto min-h-dvh flex flex-col">
        <div className="flex lg:flex-row flex-col md:flex-col flex-1 pt-7 lg:pt-17">
          <div className="lg:w-[8%] sm:w-full flex flex-col">
            <SideNavbar />
          </div>
          <div className="lg:w-[33%] w-full flex flex-col">
            <ProfileCard />
          </div>
          <div
            id="scroller"
            className="lg:w-[60%] w-full lg:pt-0 pt-5 flex flex-col"
          >
            <HeroSection />
            <TechStackSection />
            <ProjectsSection />
            {/* <ContactSection/> */}
          </div>
        </div>
        <div className="flex">
          <div className="w-[8%]"></div>
          <div className="w-[32%]"></div>
        </div>
          <div className="w-[100%]">
            <Footer />
          </div>
        <div className="hidden lg:block">
          <BackToTopButton />
        </div>
      </div>
    </>
  );
}

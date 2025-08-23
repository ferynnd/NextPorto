import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  UserPen,
  Dumbbell,
  Wrench,
  Briefcase,
  Send,
} from "lucide-react";
import { ModeToggle } from "./mode-toggle";

// Helper function for smooth scroll to section
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function SideNavbar() {
  // Default active to "profile"
  const [active, setActive] = useState("profile");

  // Map menu items to section IDs
  const menuItems = [
    { id: "profile", icon: <UserPen size={20} />, section: "profile" },
    { id: "tools", icon: <Dumbbell size={20} />, section: "techstack" },
    { id: "portfolio", icon: <Briefcase size={20} />, section: "portfolio" },
    { id: "contact", icon: <Send size={20} />, section: "contact" },
  ];

  // Handler for navigation
  const handleNav = (item: typeof menuItems[0]) => {
    setActive(item.id);
    scrollToSection(item.section);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col items-center space-y-2 w-full">
        <ModeToggle />
        <div className="flex flex-col items-center dark:bg-black/80 bg-white/90 rounded-full py-3.5 px-2 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item)}
              className={cn(
                "flex items-center justify-center w-12 h-12 rounded-full transition-colors",
                active === item.id
                  ? " dark:bg-black bg-white text-green-500 dark:text-green-500"
                  : "text-black dark:text-white dark:bg-black bg-white hover:bg-gray-300 dark:hover:bg-gray-800"
              )}
              aria-label={item.id}
              type="button"
            >
              {item.icon}
            </button>
          ))}
        </div>
      </div>
      {/* Mobile Bottom Dock */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden flex items-center justify-between px-4 py-2 bg-white/90 dark:bg-black/80 backdrop-blur shadow-t rounded-t-2xl">
        <div className="flex flex-1 justify-evenly">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item)}
              className={cn(
                "flex items-center justify-center w-11 h-11 rounded-full transition-colors",
                active === item.id
                  ? "bg-white dark:bg-black text-green-500 dark:text-green-500 shadow"
                  : "text-black dark:text-white bg-transparent hover:bg-gray-200 dark:hover:bg-gray-800"
              )}
              aria-label={item.id}
              type="button"
            >
              {item.icon}
            </button>
          ))}
        </div>
        <div className="ml-2">
          <ModeToggle />
        </div>
      </div>
    </>
  );
}

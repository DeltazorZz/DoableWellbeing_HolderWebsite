"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/assets/images/DoableLogo-noBg.png";

const navItems = [
  { label: "Home", href: "home" },
  { label: "Our Mission", href: "mission" },
  { label: "Services", href: "services" },
  { label: "Contact Us", href: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.45;
      let currentSection = "home";

      for (const item of navItems) {
        const section = document.getElementById(item.href);
        if (!section) continue;

        if (
          scrollPosition >= section.offsetTop &&
          scrollPosition < section.offsetTop + section.offsetHeight
        ) {
          currentSection = section.id;
        }
      }

      const isBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 20;

      if (isBottom) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#fdfdfb]/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-12 py-5">
        <a href="#home">
          <Image
            src={logo}
            alt="Doable Wellbeing"
            className="h-auto w-[165px]"
            priority
          />
        </a>

        <div className="hidden items-center gap-12 text-[15px] font-medium text-black md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`#${item.href}`}
              className="relative transition hover:opacity-70"
            >
              {item.label}

              {activeSection === item.href && (
                <span className="absolute left-1/2 -bottom-4 h-2 w-2 -translate-x-1/2 rounded-full bg-[#4da3ff]" />
              )}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
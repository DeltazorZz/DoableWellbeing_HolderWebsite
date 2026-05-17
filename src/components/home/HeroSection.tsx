"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  Leaf,
  Lightbulb,
  Smile,
  Sun,
  Target,
  BookOpen,
  Star,
} from "lucide-react";

import character1 from "@/assets/images/characters/character-1.png";
import character2 from "@/assets/images/characters/character-2.png";
import character3 from "@/assets/images/characters/character-3.png";
import character4 from "@/assets/images/characters/character-4.png";
import character5 from "@/assets/images/characters/character-5.png";
import character6 from "@/assets/images/characters/character-6.png";
import character7 from "@/assets/images/characters/character-7.png";
import character8 from "@/assets/images/characters/character-8.png";

const characters = [
  { name: "Mood", bg: "bg-pink-100", image: character1, icon: Smile },
  { name: "Care", bg: "bg-orange-100", image: character2, icon: Heart },
  { name: "Balance", bg: "bg-green-100", image: character3, icon: Leaf },
  { name: "Ideas", bg: "bg-purple-100", image: character4, icon: Lightbulb },
  { name: "Calm", bg: "bg-blue-100", image: character5, icon: Sun },
  { name: "Focus", bg: "bg-violet-100", image: character6, icon: Target },
  { name: "Learn", bg: "bg-yellow-100", image: character7, icon: BookOpen },
  { name: "Purpose", bg: "bg-cyan-100", image: character8, icon: Star },
];

export default function HeroSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-14 px-12 pt-12 pb-10 items-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="max-w-[580px]"
      >
        <h1 className="text-[52px] leading-[1.15] font-extrabold tracking-tight">
          Better <span className="text-[#ff5db8]">Wellbeing</span>
          <br />
          one step at a time
        </h1>

        <p className="mt-7 text-[20px] leading-8 text-[#4b4d6b] max-w-[480px]">
          Simple daily steps to help you feel better, think clearer and live more meaningful days.
        </p>

        <button className="mt-9 w-full max-w-[430px] rounded-full bg-[#4da3ff] px-8 py-5 text-white text-[17px] font-semibold shadow-lg shadow-blue-200 hover:scale-[1.02] transition">
          What would you like to improve this week?
        </button>

        <div className="mt-8 flex gap-4 justify-center max-w-[430px]">
          {[0, 1, 2, 3, 4].map((dot) => (
            <span
              key={dot}
              className={`h-3 w-3 rounded-full ${
                dot === 0 ? "bg-[#4da3ff]" : "bg-blue-100"
              }`}
            />
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
        {characters.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`${item.bg} relative h-[175px] rounded-[22px] overflow-hidden shadow-sm flex items-end justify-center`}
            >
          <div className="absolute inset-0 flex items-end justify-center">
            <Image
              src={item.image}
              alt={item.name}
              className="h-full w-auto object-contain object-bottom"
              sizes="(max-width: 768px) 50vw, 180px"
            />
          </div>

              <div className="absolute left-3 bottom-3 grid h-10 w-10 place-items-center rounded-full bg-white shadow-md">
                <Icon size={21} className="text-[#4da3ff]" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
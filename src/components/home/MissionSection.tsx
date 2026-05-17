"use client";

import { motion } from "framer-motion";
import { Sprout } from "lucide-react";

export default function MissionSection() {
  return (
    <section id="mission" className="px-12 py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-4 text-[15px] font-semibold uppercase tracking-[0.2em] text-[#4da3ff]">
            Our Mission
          </p>

          <h2 className="max-w-[560px] text-[46px] font-extrabold leading-[1.15] tracking-tight">
            Everyone’s wellbeing journey is unique
          </h2>

          <p className="mt-8 max-w-[520px] text-[19px] leading-8 text-[#4b4d6b]">
            We believe wellbeing should feel approachable, personal and achievable.
            Small improvements every day can create meaningful long term change.
          </p>

          <p className="mt-6 max-w-[520px] text-[19px] leading-8 text-[#4b4d6b]">
            Doable Wellbeing is designed to support people through simple routines,
            emotional awareness and practical guidance that fits real life.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[36px] bg-[#f7f4ff] p-10"
        >
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-pink-200 blur-3xl opacity-40" />

          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-blue-200 blur-3xl opacity-40" />

          <div className="relative z-10">
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white shadow-md">
              <Sprout size={40} className="text-[#4da3ff]" />
            </div>

            <h3 className="mt-8 text-[34px] font-bold leading-tight">
              Start small,
              <br />
              grow daily
            </h3>

            <p className="mt-6 max-w-[420px] text-[18px] leading-8 text-[#4b4d6b]">
              Choose one small step today.
              Consistency matters more than perfection.
            </p>

            <div className="mt-10 flex gap-4">
              <div className="rounded-full bg-white px-5 py-3 text-[15px] font-medium shadow-sm">
                Mental wellbeing
              </div>

              <div className="rounded-full bg-white px-5 py-3 text-[15px] font-medium shadow-sm">
                Daily growth
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
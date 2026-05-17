"use client";

import { motion } from "framer-motion";
import {
  HeartHandshake,
  Brain,
  BookHeart,
  Compass,
} from "lucide-react";

const services = [
  {
    title: "1-to-1 Coaching",
    text: "Personal guidance focused on realistic progress and sustainable wellbeing.",
    icon: HeartHandshake,
  },
  {
    title: "Mental Clarity",
    text: "Tools and exercises that help reduce overwhelm and improve focus.",
    icon: Brain,
  },
  {
    title: "Wellbeing Resources",
    text: "Simple articles and practical exercises designed for everyday life.",
    icon: BookHeart,
  },
  {
    title: "Growth Direction",
    text: "Support for building routines, confidence and long term consistency.",
    icon: Compass,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="px-12 py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[650px]">
          <p className="mb-4 text-[15px] font-semibold uppercase tracking-[0.2em] text-[#4da3ff]">
            Services
          </p>

          <h2 className="text-[46px] font-extrabold leading-[1.15] tracking-tight">
            Support designed to feel approachable
          </h2>

          <p className="mt-6 text-[19px] leading-8 text-[#4b4d6b]">
            Our goal is to make wellbeing support feel calm, accessible and practical
            for real everyday situations.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-[28px] border border-[#ececec] bg-white p-8 shadow-sm hover:-translate-y-1 hover:shadow-lg transition"
              >
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#f4f7ff]">
                  <Icon size={30} className="text-[#4da3ff]" />
                </div>

                <h3 className="mt-7 text-[24px] font-bold leading-tight">
                  {service.title}
                </h3>

                <p className="mt-5 text-[17px] leading-7 text-[#4b4d6b]">
                  {service.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
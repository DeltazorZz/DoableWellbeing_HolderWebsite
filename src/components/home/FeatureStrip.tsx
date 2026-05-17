import { Leaf, Smile, Star, Target } from "lucide-react";

const features = [
  {
    title: "Feel better",
    text: "Small habits that boost your mood.",
    icon: Smile,
    bg: "bg-purple-100",
  },
  {
    title: "Reduce stress",
    text: "Practical tools to find your balance.",
    icon: Leaf,
    bg: "bg-green-100",
  },
  {
    title: "Build consistency",
    text: "Create routines that stick.",
    icon: Target,
    bg: "bg-blue-100",
  },
  {
    title: "Live with purpose",
    text: "Focus on what really matters.",
    icon: Star,
    bg: "bg-orange-100",
  },
];

export default function FeatureStrip() {
  return (
    <section id="features" className="mt-10 bg-[#f7f4ff] px-12 py-8">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 md:grid-cols-4">
        {features.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="flex items-center gap-5">
              <div className={`${item.bg} grid h-16 w-16 shrink-0 place-items-center rounded-full`}>
                <Icon size={30} className="text-[#4da3ff]" />
              </div>

              <div>
                <h3 className="font-bold text-black">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[#4b4d6b]">
                  {item.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
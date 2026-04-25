import { BookOpen, TrendingUp, PlayCircle } from "lucide-react";

export default function Features() {
  const items = [
    {
      icon: BookOpen,
      title: "Structured Learning Paths",
      desc: "Follow step-by-step courses designed to take you from beginner to advanced.",
    },
    {
      icon: TrendingUp,
      title: "Real Progress Tracking",
      desc: "Monitor your journey and stay motivated with visible growth insights.",
    },
    {
      icon: PlayCircle,
      title: "Interactive Experience",
      desc: "Engage with lessons and retain knowledge faster.",
    },
  ];

  return (
    <div className="py-24 px-6 bg-gradient-to-b from-white to-gray-50 border-y">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Why Choose <span className="text-indigo-600">SkillTrack</span>
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Everything you need to stay consistent and actually finish what you start.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {items.map((item, i) => (
          <div
            key={i}
            className="group p-8 rounded-2xl border bg-gray-50 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition">
              <item.icon size={26} />
            </div>

            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
            <p className="text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

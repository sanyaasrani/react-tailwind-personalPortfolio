import { Trophy, Code, Star } from "lucide-react";

const codingStats = [
  {
    icon: Trophy,
    title: "500+",
    subtitle: "LeetCode Problems",
    description: "Solved problems across arrays, graphs, DP & more",
  },
  {
    icon: Code,
    title: "830",
    subtitle: "Codeforces Rating",
    description: "Active competitive programmer",
  },
  {
    icon: Star,
    title: "DSA",
    subtitle: "GeeksforGeeks Practice",
    description: "Regularly solving DSA problems",
  },
  {
    icon: Trophy,
    title: "Problem Solving",
    subtitle: "Strong Logical Skills",
    description: "Focused on algorithms & optimization",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-28 overflow-hidden relative">

      <div className="text-center mb-16 animate-fade-in animation-delay-100">
        <h2 className="text-4xl font-bold">
          My <span className="text-[var(--color-primary)]">Coding Journey</span>
        </h2>
      </div>

      <div className="relative overflow-hidden">

        <div className="flex gap-8 animate-marquee w-max">

          {[...codingStats, ...codingStats].map((item, idx) => (
            <div
              key={idx}
              className="min-w-[300px] glass p-8 rounded-2xl border  border-[var(--color-primary)]/20 hover:border-[var(--color-primary)]/40 transition-all"
            >
              <item.icon className="w-8 h-8 text-[var(--color-primary)] mb-4" />

              <h3 className="text-3xl font-bold text-[var(--color-primary)] mb-1">
                {item.title}
              </h3>

              <p className="font-semibold mb-2">{item.subtitle}</p>

              <p className="text-sm text-[var(--color-muted-foreground)]">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};
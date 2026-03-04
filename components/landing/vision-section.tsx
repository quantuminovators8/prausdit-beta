import { Shield, Cloud, Boxes } from "lucide-react";

const stats = [
  {
    icon: Shield,
    value: "100%",
    label: "On-Device Inference",
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    iconClass: "text-primary",
  },
  {
    icon: Cloud,
    value: "0",
    label: "Cloud Dependencies",
    colorClass: "text-accent",
    bgClass: "bg-accent/10",
    iconClass: "text-accent",
  },
  {
    icon: Boxes,
    value: "Open",
    label: "SDK Ecosystem",
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    iconClass: "text-primary",
  },
];

export function VisionSection() {
  return (
    <section className="section-alt bg-secondary/20 px-4 py-16 sm:px-6 sm:py-20 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        {/* Header */}
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          Our Vision
        </p>
        <h2 className="mb-4 text-2xl font-bold text-foreground text-balance sm:text-3xl md:text-4xl">
          Toward Responsible Intelligence
        </h2>
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg md:max-w-2xl">
          We are building toward a future where artificial general intelligence
          emerges from principled engineering, not reckless scaling. Every system
          we design prioritizes safety, interpretability, and human alignment.
          The path to AGI must be deliberate, transparent, and grounded in
          rigorous research.
        </p>

        {/* Stats -- vertical stack on mobile, horizontal row on md+ */}
        <div className="mx-auto mt-10 grid max-w-sm grid-cols-1 gap-6 sm:mt-12 sm:max-w-none sm:grid-cols-3 sm:gap-4 md:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card px-6 py-5 transition-all duration-300 hover:shadow-md sm:px-4 sm:py-6"
            >
              <div
                className={`mb-1 flex h-10 w-10 items-center justify-center rounded-full ${stat.bgClass}`}
              >
                <stat.icon size={20} className={stat.iconClass} />
              </div>
              <p
                className={`text-2xl font-bold sm:text-3xl ${stat.colorClass}`}
              >
                {stat.value}
              </p>
              <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

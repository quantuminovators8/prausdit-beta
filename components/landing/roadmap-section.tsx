import { CheckCircle2, Loader2, Clock, CalendarClock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type PhaseStatus = "completed" | "in-progress" | "upcoming" | "planned";

interface Phase {
  phase: string;
  title: string;
  status: PhaseStatus;
  description: string;
}

const phases: Phase[] = [
  {
    phase: "Phase I",
    title: "AI Prototypes",
    status: "completed",
    description:
      "Research-stage AI agent prototypes, inference benchmarking, and hardware compatibility studies.",
  },
  {
    phase: "Phase II",
    title: "AI Core Engine",
    status: "in-progress",
    description:
      "Building the System Inference Plane, Context Graph, and foundational AI services layer.",
  },
  {
    phase: "Phase III",
    title: "Protroit OS Foundation",
    status: "upcoming",
    description:
      "Kernel integration, NPU driver stack, Praus-Vault implementation, and system-level agent deployment.",
  },
  {
    phase: "Phase IV",
    title: "Developer Ecosystem",
    status: "planned",
    description:
      "AgentKit SDK public release, developer portal, partner program, and community-driven agent marketplace.",
  },
];

const statusConfig: Record<
  PhaseStatus,
  {
    label: string;
    icon: typeof CheckCircle2;
    badgeClass: string;
    dotClass: string;
    cardBorderClass: string;
    phaseTextClass: string;
  }
> = {
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    badgeClass:
      "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400",
    dotClass:
      "bg-emerald-500 dark:bg-emerald-400 ring-4 ring-emerald-500/20 dark:ring-emerald-400/20",
    cardBorderClass:
      "border-emerald-500/20 dark:border-emerald-400/20",
    phaseTextClass: "text-emerald-600 dark:text-emerald-400",
  },
  "in-progress": {
    label: "In Progress",
    icon: Loader2,
    badgeClass: "bg-primary/10 text-primary",
    dotClass:
      "bg-primary ring-4 ring-primary/20 dark:shadow-[0_0_16px_rgba(0,245,255,0.5)]",
    cardBorderClass:
      "border-primary/30 shadow-md dark:shadow-[0_0_24px_rgba(0,245,255,0.08)]",
    phaseTextClass: "text-primary",
  },
  upcoming: {
    label: "Upcoming",
    icon: Clock,
    badgeClass:
      "bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400",
    dotClass:
      "bg-amber-500/60 dark:bg-amber-400/60 ring-4 ring-amber-500/10 dark:ring-amber-400/10",
    cardBorderClass: "border-amber-500/15 dark:border-amber-400/15",
    phaseTextClass: "text-amber-600 dark:text-amber-400",
  },
  planned: {
    label: "Planned",
    icon: CalendarClock,
    badgeClass: "bg-secondary text-muted-foreground",
    dotClass: "bg-border ring-4 ring-border/30",
    cardBorderClass: "border-border",
    phaseTextClass: "text-muted-foreground",
  },
};

export function RoadmapSection() {
  return (
    <section className="section-alt py-16 px-4 bg-secondary/20 sm:px-6 sm:py-20 md:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 text-center sm:mb-14 md:mb-16">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            Roadmap
          </p>
          <h2 className="mb-4 text-2xl font-bold text-foreground text-balance sm:text-3xl md:text-4xl">
            Building in Public
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Transparent milestones from research to release. Follow our journey
            from AI prototypes to a full developer ecosystem.
          </p>
        </div>

        {/* ── Mobile layout (stacked cards with left timeline) ── */}
        <div className="relative md:hidden">
          {/* Vertical line */}
          <div
            className="absolute left-[15px] top-2 bottom-2 w-0.5 rounded-full bg-border"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6">
            {phases.map((p) => {
              const config = statusConfig[p.status];
              const StatusIcon = config.icon;
              return (
                <div key={p.phase} className="relative flex gap-4">
                  {/* Dot column */}
                  <div className="relative z-10 flex shrink-0 items-start pt-5">
                    <div
                      className={`h-[14px] w-[14px] rounded-full transition-all ${config.dotClass}`}
                    />
                  </div>

                  {/* Card */}
                  <div className="min-w-0 flex-1">
                    <Card
                      className={`rounded-xl border transition-all duration-300 ${config.cardBorderClass}`}
                    >
                      <CardContent className="p-4 sm:p-5">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[11px] font-bold uppercase tracking-widest ${config.phaseTextClass}`}
                          >
                            {p.phase}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${config.badgeClass}`}
                          >
                            <StatusIcon
                              size={11}
                              className={
                                p.status === "in-progress" ? "animate-spin" : ""
                              }
                            />
                            {config.label}
                          </span>
                        </div>
                        <h3 className="mb-1 text-base font-semibold text-card-foreground sm:text-lg">
                          {p.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {p.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Desktop layout (alternating timeline) ── */}
        <div className="relative hidden md:block">
          {/* Center vertical line */}
          <div
            className="absolute left-1/2 top-2 bottom-2 w-0.5 -translate-x-1/2 rounded-full bg-border"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10 lg:gap-12">
            {phases.map((p, i) => {
              const config = statusConfig[p.status];
              const StatusIcon = config.icon;
              const isLeft = i % 2 === 0;

              return (
                <div key={p.phase} className="relative">
                  {/* Center dot */}
                  <div className="absolute left-1/2 top-5 z-10 -translate-x-1/2">
                    <div
                      className={`h-4 w-4 rounded-full transition-all ${config.dotClass}`}
                    />
                  </div>

                  {/* Card row */}
                  <div className="flex items-start">
                    {/* Left side */}
                    <div
                      className={`w-[calc(50%-2rem)] ${
                        isLeft ? "pr-2" : ""
                      }`}
                    >
                      {isLeft && (
                        <Card
                          className={`rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${config.cardBorderClass}`}
                        >
                          <CardContent className="p-6">
                            <div className="mb-2 flex items-center gap-3">
                              <span
                                className={`text-xs font-bold uppercase tracking-widest ${config.phaseTextClass}`}
                              >
                                {p.phase}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.badgeClass}`}
                              >
                                <StatusIcon
                                  size={12}
                                  className={
                                    p.status === "in-progress"
                                      ? "animate-spin"
                                      : ""
                                  }
                                />
                                {config.label}
                              </span>
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                              {p.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {p.description}
                            </p>
                          </CardContent>
                        </Card>
                      )}
                    </div>

                    {/* Center gap */}
                    <div className="w-16 shrink-0" />

                    {/* Right side */}
                    <div
                      className={`w-[calc(50%-2rem)] ${
                        !isLeft ? "pl-2" : ""
                      }`}
                    >
                      {!isLeft && (
                        <Card
                          className={`rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${config.cardBorderClass}`}
                        >
                          <CardContent className="p-6">
                            <div className="mb-2 flex items-center gap-3">
                              <span
                                className={`text-xs font-bold uppercase tracking-widest ${config.phaseTextClass}`}
                              >
                                {p.phase}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.badgeClass}`}
                              >
                                <StatusIcon
                                  size={12}
                                  className={
                                    p.status === "in-progress"
                                      ? "animate-spin"
                                      : ""
                                  }
                                />
                                {config.label}
                              </span>
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                              {p.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {p.description}
                            </p>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

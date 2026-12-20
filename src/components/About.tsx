import { Layers, Lightbulb, Users } from "lucide-react";
import { LiveConnections } from "./LiveConnections";
import { Reveal } from "./Reveal";

const PRINCIPLES = [
  {
    icon: Lightbulb,
    title: "Product-first",
    subtitle: "Build what matters",
  },
  {
    icon: Layers,
    title: "Systems",
    subtitle: "Scalable and maintainable",
  },
  {
    icon: Users,
    title: "Community",
    subtitle: "Mentor and teach",
  },
] as const;

const STATS = [
  { value: "2+", label: "Years experience", accent: true },
  { value: "17", label: "Projects shipped", accent: false },
  { value: "40", label: "Technologies", accent: false },
  { value: "80+", label: "Students mentored", accent: false },
] as const;

export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-4 py-12 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1240px] space-y-3">
        <Reveal>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Wide Tile (7 cols) */}
            <div className="bento-tile flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
                  Product-first engineer.
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  I&apos;m a full-stack developer with 2+ years of experience
                  building modern web applications in HealthTech, EdTech and AI,
                  from prototype to scalable production systems.
                </p>
              </div>
            </div>

            {/* Tall Tile (5 cols) */}
            <div className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <p className="font-mono text-xs text-muted">Principles</p>
              <div className="mt-6 space-y-3">
                {PRINCIPLES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 rounded-[12px] border border-border bg-raised p-4"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface text-accent-text">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted">{item.subtitle}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Four Stat Tiles in a row */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-12">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bento-tile flex flex-col justify-between p-5 sm:p-8 lg:col-span-3"
              >
                <p
                  className={
                    "font-display text-5xl font-bold leading-none tracking-[-0.04em] sm:text-7xl xl:text-[6rem] " +
                    (stat.accent ? "text-accent-text" : "text-foreground")
                  }
                >
                  {stat.value}
                </p>
                <p className="mt-5 font-mono text-xs text-muted sm:mt-6">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Live Connected Integrations (LeetCode, Spotify, GitHub & Profiles) */}
        <Reveal delay={0.08}>
          <LiveConnections />
        </Reveal>
      </div>
    </section>
  );
}

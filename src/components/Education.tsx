import { GraduationCap, Star } from "lucide-react";
import { educationData } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Education() {
  const [university, highSchool, middleSchool] = educationData;

  return (
    <section
      id="education"
      className="scroll-mt-24 px-4 py-12 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
              Academic background
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* University Tile (7 cols) */}
            {university ? (
              <div className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>

                    {university.grade ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-btn-border bg-btn px-3 py-1 font-mono text-xs font-semibold text-btn-ink">
                        <Star className="h-3 w-3 text-accent-text" aria-hidden="true" />
                        {university.grade}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                    {university.institution}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-foreground/90 sm:text-base">
                    {university.degree}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {university.period} · {university.location}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {university.description}
                  </p>
                </div>

                {university.keySkills && university.keySkills.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-5">
                    {university.keySkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Schooling Tile (5 cols) */}
            <div className="bento-tile flex flex-col justify-between gap-3 p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-muted">Schooling</p>
                <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-foreground">
                  {highSchool?.institution ?? middleSchool?.institution}
                </h3>
              </div>

              <div className="space-y-3">
                {highSchool ? (
                  <div className="rounded-[12px] border border-border bg-raised p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {highSchool.degree}
                      </p>
                      {highSchool.grade ? (
                        <span className="rounded-[8px] border border-btn-border bg-btn px-2.5 py-1 font-mono text-xs font-medium text-btn-ink">
                          {highSchool.grade}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {highSchool.period}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {highSchool.achievements.join(" · ")}
                    </p>
                  </div>
                ) : null}

                {middleSchool ? (
                  <div className="rounded-[12px] border border-border bg-raised p-4">
                    <p className="text-sm font-semibold text-foreground">
                      {middleSchool.degree}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {middleSchool.period}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {middleSchool.achievements.slice(0, 3).join(" · ")}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

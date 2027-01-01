"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { PageTransition } from "@/components/cosmos/PageTransition";
import { ScrollReveal } from "@/components/cosmos/ScrollReveal";

import { researchProjects } from "@/lib/research-projects";
import { publications, underReviewManuscripts } from "@/lib/publications";
const papers = new Map(
  [...publications, ...underReviewManuscripts].map((p) => [p.code, p]),
);

export function ProjectsConstructs() {
  return (
    <PageTransition>
      <section className="min-h-screen px-4 sm:px-6 py-10 md:py-14">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <p className="text-xs font-sans text-rubric tracking-[0.25em] uppercase mb-3">
              Selected Research Projects
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#111111] mb-3">
              Research &amp; Projects
            </h1>
            <p className="text-sm text-[#525252] max-w-2xl mb-3">
              Theoretical foundations, certified machine learning,
              neuro-symbolic reasoning, and neuromorphic time-series
              forecasting.
            </p>
            <div className="h-[1px] w-full bg-black mb-10 md:mb-14" />
          </ScrollReveal>

          <div className="space-y-6 md:space-y-8">
            {researchProjects.map((project, idx) => (
              <ScrollReveal
                key={project.title}
                delay={Math.min(idx * 0.08, 0.3)}
              >
                <article
                  id={project.id}
                  tabIndex={-1}
                  className="scroll-mt-6 paper hover:border-rubric/35 p-5 sm:p-6 md:p-8 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
                    <h2 className="text-xl md:text-2xl font-semibold text-[#111111] leading-snug">
                      {project.title}
                    </h2>
                    <span className="text-xs font-sans text-[#525252] px-3 py-1 bg-white/[0.04] border border-neutral-300 w-fit shrink-0">
                      {project.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252] mb-4">
                    <span className="text-[#282828] font-medium">
                      {project.role}
                    </span>
                    {project.advisors && project.advisors.length > 0 && (
                      <>
                        <span>·</span>
                        <span>
                          Supervisor / Advisor:{" "}
                          {project.advisors.map((adv, i) => (
                            <span key={adv.name}>
                              <a
                                href={adv.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-rubric hover:underline"
                              >
                                {adv.name}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                              {i < (project.advisors?.length ?? 0) - 1
                                ? ", "
                                : ""}
                            </span>
                          ))}
                        </span>
                      </>
                    )}
                    {project.outputRefs.length > 0 && (
                      <>
                        <span>·</span>
                        <div className="inline-flex items-center gap-1.5">
                          {project.outputRefs.map((refCode) => (
                            <Link
                              key={refCode}
                              href={"/publications#" + papers.get(refCode)?.id}
                              title={papers.get(refCode)?.title}
                              className="text-xs font-sans px-2 py-0.5 rounded bg-rubric/15 text-rubric border border-rubric/25 hover:bg-rubric/25 transition-colors"
                            >
                              Paper {refCode}
                            </Link>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {project.collaborators && (
                    <p className="text-xs text-[#525252] mb-4 leading-relaxed">
                      <span className="text-[#282828] font-medium">
                        Collaborators &amp; Guides:
                      </span>{" "}
                      {project.collaborators.map((collab, i) => (
                        <span key={collab.name}>
                          <a
                            href={collab.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-rubric hover:underline"
                          >
                            {collab.name}
                          </a>
                          {i < (project.collaborators?.length ?? 0) - 1
                            ? ", "
                            : ""}
                        </span>
                      ))}
                    </p>
                  )}

                  <ul className="space-y-2.5 pt-3 border-t border-neutral-300">
                    {project.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#282828] leading-relaxed"
                      >
                        <span className="text-rubric mt-1.5 text-[7px]">■</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

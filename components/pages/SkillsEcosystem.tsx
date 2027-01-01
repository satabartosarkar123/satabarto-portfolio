"use client";

import { motion } from "framer-motion";
import { PageTransition } from "@/components/cosmos/PageTransition";
import { ScrollReveal } from "@/components/cosmos/ScrollReveal";

const clusters = [
  {
    title: "ML / DL & Graph Learning",
    organisms: [
      "PyTorch",
      "scikit-learn",
      "timm",
      "Hugging Face Hub",
      "RDKit",
      "OGB",
    ],
  },
  {
    title: "Programming",
    organisms: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    title: "Statistics & Evaluation",
    organisms: [
      "Conformal Prediction",
      "Permutation & Multiple-Testing Control",
      "Friedman / Nemenyi",
      "Wilcoxon",
      "Bootstrap",
      "Bayesian Tests",
    ],
  },
  {
    title: "Theory",
    organisms: [
      "Learning Theory",
      "Information Theory",
      "Group Theory",
      "Convex Optimisation",
    ],
  },
  {
    title: "Compute",
    organisms: [
      "marimo / molab",
      "Jupyter on Cloud GPUs",
      "Resumable Checkpointed Pipelines",
    ],
  },
  {
    title: "Writing & Dissemination",
    organisms: [
      "LaTeX (IEEEtran, Elsevier CAS, AAAI, PMLR)",
      "OpenReview",
      "arXiv",
    ],
  },
];

export function SkillsEcosystem() {
  return (
    <PageTransition>
      <section className="min-h-screen px-4 sm:px-6 py-10 md:py-14">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <p className="text-xs font-sans text-rubric tracking-[0.25em] uppercase mb-3">
              Technical &amp; Theoretical Stack
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#111111] mb-2">
              Skills
            </h1>
            <p className="text-sm text-[#525252] max-w-lg mb-3">
              Tools, statistical rigor, and mathematical foundations used across
              research and systems work.
            </p>
            <div className="h-[1px] w-full bg-black mb-10 md:mb-14" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clusters.map((cluster, idx) => (
              <ScrollReveal key={cluster.title} delay={idx * 0.08}>
                <div className="p-6 paper hover:border-rubric/35 h-full transition-colors">
                  <h2 className="text-sm font-sans font-semibold text-rubric mb-5">
                    {cluster.title}
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    {cluster.organisms.map((org, i) => (
                      <motion.span
                        key={org}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.06 + i * 0.03 }}
                        className="skill-tag px-3 py-1.5 text-xs font-sans"
                      >
                        {org}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

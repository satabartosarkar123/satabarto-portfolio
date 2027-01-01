"use client";
import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { researchProjects } from "@/lib/research-projects";
import { useState, useRef } from "react";
import { publications, underReviewManuscripts } from "@/lib/publications";
function GoogleScholarIcon({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
    </svg>
  );
}

function MentorAvatar({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-[#eeeeee] border border-rubric/40 flex items-center justify-center text-sm font-sans font-semibold text-rubric">
        {initials}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={64}
      height={64}
      onError={() => setFailed(true)}
      className="w-13 h-13 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-rubric/40 "
    />
  );
}

const researchPillars = [
  {
    title: "Trustworthy & Certified ML",
    detail:
      "Conformal risk control, randomized smoothing (Clopper–Pearson bounds), rough-set three-way authentication, and training-free topological verification.",
  },
  {
    title: "Neuro-Symbolic & Graph Learning",
    detail:
      "Information-theoretic learnability laws for symbolic rules in GNNs, out-of-fold rule discovery, and program-symmetry theory of concept grounding.",
  },
  {
    title: "Neuromorphic & Membrane Computing",
    detail:
      "Event-driven Spiking Neural P systems, Takagi–Sugeno fuzzy-recurrent architectures, and ultra-low-energy (~33 nJ) time-series forecasting.",
  },
];

export function HomeAwakening() {
  const research = useRef<HTMLDialogElement>(null);
  return (
    <>
      <section className="cover">
        <div className="spread">
          <div className="story">
            <h1>What Can a Machine Learn?</h1>
            <p>
              I’m Satabarto Sarkar, an undergraduate researcher at IEM Kolkata.
              I study what graph neural networks miss, when we can trust a
              generated image, and how spiking neural P systems can forecast a
              time series with very little energy.
            </p>
            <button
              className="explore"
              type="button"
              aria-haspopup="dialog"
              onClick={() => research.current?.showModal()}
            >
              Explore the research <ArrowRight size={16} />
            </button>
            <dialog
              className="research-index"
              aria-labelledby="research-index-title"
              ref={research}
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <h2 id="research-index-title">Research projects</h2>
                <button
                  type="button"
                  aria-label="Close research projects"
                  className="p-2"
                  onClick={() => research.current?.close()}
                >
                  <X size={22} />
                </button>
              </div>
              {researchProjects.map((project, index) => (
                <a
                  key={project.id}
                  href={"/projects#" + project.id}
                  onClick={() => research.current?.close()}
                >
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {project.topic}
                  <ArrowRight size={16} />
                </a>
              ))}
            </dialog>
          </div>
          <Image
            src="/images/satabarto-hero-latest.jpg"
            alt="Satabarto Sarkar"
            width={770}
            height={1024}
            sizes="(max-width: 760px) 78vw, 34vw"
            priority
          />
        </div>
      </section>
      <div className="edition">
        <section>
          <h2>Selected Publications</h2>
          <div className="columns">
            {publications.slice(0, 2).map((p) => (
              <article key={p.id}>
                <span className="rubric">
                  {p.venueShort} · {p.status}
                </span>
                <h3>
                  <a href={p.url ?? "/publications#" + p.id}>{p.title}</a>
                </h3>
                <p>By {p.authors.join(", ")}</p>
              </article>
            ))}
          </div>
          <Link className="more" href="/publications">
            All {publications.length + underReviewManuscripts.length} papers and
            manuscripts →
          </Link>
        </section>
        <section>
          <h2>Research Interests</h2>
          <div className="columns">
            {researchPillars.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <h2>Research Mentors</h2>
          <div className="columns mentors">
            {/* Mentor 1: Dr. Sandip Chakraborty */}
            <div className="mentor">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <MentorAvatar
                  src="/images/mentors/sandip-chakraborty.jpg"
                  alt="Dr. Sandip Chakraborty"
                  initials="SC"
                />
                <a
                  href="https://scholar.google.com/citations?hl=en&user=pQ6C8YAAAAAJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Dr. Sandip Chakraborty — Google Scholar"
                  className="inline-flex items-center gap-1 px-2 py-1 bg-rubric/10 border border-rubric/25 text-rubric hover:bg-rubric/20 text-xs font-sans transition-colors"
                >
                  <GoogleScholarIcon className="w-3 h-3" />
                  <span>Scholar</span>
                </a>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#111111]">
                    Dr. Sandip Chakraborty
                  </h3>
                  <span className="text-xs font-sans text-[#525252]">
                    May – Jul 2026
                  </span>
                </div>
                <p className="text-xs font-sans text-rubric mt-0.5 mb-2">
                  IIT Kharagpur · Ubiquitous Network Lab
                </p>
                <p className="text-xs text-[#282828] leading-relaxed mb-3">
                  Research Intern under his supervision — built a multithreaded
                  automated 5G QoE measurement framework on Jetson Nano and
                  Android devices, decoupling Appium UI automation from ADB
                  logging and extracting baseband metrics via Magisk/root.
                </p>
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-1 text-xs font-sans text-rubric hover:underline"
                >
                  Experience <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Mentor 2: Dr. Prithwineel Paul */}
            <div className="mentor">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <MentorAvatar
                  src="/images/mentors/prithwineel-paul.jpg"
                  alt="Dr. Prithwineel Paul"
                  initials="PP"
                />
                <a
                  href="https://scholar.google.com/citations?hl=en&user=DYqUKZMAAAAJ&view_op=list_works&sortby=pubdate"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Dr. Prithwineel Paul — Google Scholar"
                  className="inline-flex items-center gap-1 px-2 py-1 bg-rubric/10 border border-rubric/25 text-rubric hover:bg-rubric/20 text-xs font-sans transition-colors"
                >
                  <GoogleScholarIcon className="w-3 h-3" />
                  <span>Scholar</span>
                </a>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#111111]">
                    Dr. Prithwineel Paul
                  </h3>
                  <span className="text-xs font-sans text-[#525252]">
                    2025 – Present
                  </span>
                </div>
                <p className="text-xs font-sans text-rubric mt-0.5 mb-2">
                  Research Guide · Neuro-Symbolic, GNNs &amp; SNP
                </p>
                <p className="text-xs text-[#282828] leading-relaxed mb-3">
                  Guided my work across symbolic rule learnability in GNNs,
                  event-driven Spiking Neural P networks, Takagi–Sugeno
                  neuro-fuzzy forecasting, and certified image authentication.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-sans">
                  {[
                    { code: "W1", id: "sarkar2026pricing" },
                    { code: "J2", id: "j2-rules-gnns" },
                    { code: "J3", id: "j3-fuzzy-lstm-snp" },
                    { code: "J5", id: "j5-program-symmetry" },
                    { code: "W2", id: "w2-sparsity-free" },
                    { code: "W3", id: "w3-accept-defer-flag" },
                  ].map((ref) => (
                    <Link
                      key={ref.code}
                      href={`/publications#${ref.id}`}
                      className="px-2 py-0.5 rounded bg-rubric/15 text-rubric border border-rubric/25 hover:bg-rubric/30 transition-colors"
                    >
                      [{ref.code}]
                    </Link>
                  ))}
                  <Link
                    href="/publications#sarkar2026pricing"
                    className="inline-flex items-center gap-1 text-rubric hover:underline ml-1"
                  >
                    Publications <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Mentor 3: Dr. D. Sobya */}
            <div className="mentor">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <MentorAvatar
                  src="/images/mentors/d-sobya.jpg"
                  alt="Dr. D. Sobya"
                  initials="DS"
                />
                <a
                  href="https://scholar.google.com/citations?user=hc5NaiEAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Dr. D. Sobya — Google Scholar"
                  className="inline-flex items-center gap-1 px-2 py-1 bg-rubric/10 border border-rubric/25 text-rubric hover:bg-rubric/20 text-xs font-sans transition-colors"
                >
                  <GoogleScholarIcon className="w-3 h-3" />
                  <span>Scholar</span>
                </a>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#111111]">
                    Dr. D. Sobya
                  </h3>
                  <span className="text-xs font-sans text-[#525252]">
                    Jul – Nov 2026
                  </span>
                </div>
                <p className="text-xs font-sans text-rubric mt-0.5 mb-2">
                  Academic Mentor · SAR-TopoGuard
                </p>
                <p className="text-xs text-[#282828] leading-relaxed mb-3">
                  Supervised SAR-TopoGuard: training-free, speckle-aware
                  topological verification for structure-preserving
                  SAR-to-optical translation (IEEE GRSL, Accepted and Published).
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-sans">
                  <Link
                    href="/publications#sarkar2026sartopoguard"
                    className="px-2 py-0.5 rounded bg-rubric/15 text-rubric border border-rubric/25 hover:bg-rubric/30 transition-colors"
                  >
                    [J1]
                  </Link>
                  <Link
                    href="/publications#sarkar2026sartopoguard"
                    className="inline-flex items-center gap-1 text-rubric hover:underline ml-1"
                  >
                    Publication <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="record">
          <h2>Academic Record</h2>
          <p>
            B.Tech CSE, IEM Kolkata (2023–2027) · CGPA 9.8/10 (top 1%) · GATE
            2026 CS AIR 2,855 (top 1.35%)
          </p>
          <Link className="more" href="/about">
            Education and transcripts →
          </Link>
          <a href="tel:+918158933609">+91 81589 33609</a>
        </section>
      </div>
    </>
  );
}

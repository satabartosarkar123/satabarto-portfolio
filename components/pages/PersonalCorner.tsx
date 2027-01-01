"use client";

import { BookOpen, Compass, Mic2 } from "lucide-react";
import { PageTransition } from "@/components/cosmos/PageTransition";
import { ScrollReveal } from "@/components/cosmos/ScrollReveal";

const readingThinkers = [
  "Plato",
  "Immanuel Kant",
  "Adam Smith",
  "Friedrich Nietzsche",
  "Maxwell Maltz",
];

const musicalTraditions = [
  "Raag Sangeet",
  "Khyal & Vistaar",
  "Nazrul Geeti",
  "Raag-Pradhan",
  "Behag · Bageshree · Ahir Bhairab",
];

const fieldNotes = [
  { label: "Location", value: "Kolkata, India" },
  {
    label: "Vocal Practice",
    value: "Hindustani Classical (Raag Sangeet) & Nazrul Geeti",
  },
  {
    label: "Reading Focus",
    value: "Philosophy, Political Economy & Psycho-Cybernetics",
  },
];

export function PersonalCorner() {
  return (
    <PageTransition>
      <section className="min-h-screen px-4 sm:px-6 py-10 md:py-14">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <p className="text-xs font-sans text-rubric tracking-[0.25em] uppercase mb-3">
              Beyond Research
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#111111] mb-3">
              Personal Corner
            </h1>
            <p className="text-sm text-[#525252] max-w-xl mb-3 leading-relaxed">
              Classical vocal music and philosophical reading that shape how I
              think, listen, and reason outside of research.
            </p>
            <div className="h-[1px] w-full bg-black mb-10 md:mb-14" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Indian Classical Vocalist */}
            <ScrollReveal delay={0.08}>
              <div className="p-7 bg-[#ffffff]/85 border border-rubric/25 hover:bg-[#fafafa] transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 bg-rubric/10 border border-rubric/25 flex items-center justify-center">
                      <Mic2 className="w-5 h-5 text-rubric" />
                    </div>
                    <span className="text-xs font-sans px-2.5 py-1 bg-rubric/10 text-rubric border border-rubric/25">
                      Hindustani Classical · Vocal
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-[#111111] mb-2.5">
                    Indian Classical Vocal — Raag Sangeet &amp; Nazrul Geeti
                  </h2>
                  <p className="text-sm text-[#282828] leading-relaxed mb-5">
                    Indian classical vocalist specializing in Hindustani{" "}
                    <span className="text-[#111111] font-medium">
                      Raag Sangeet
                    </span>{" "}
                    (khyal, melodic <em>vistaar</em>, <em>meend</em>, and{" "}
                    <em>taal</em> structure), alongside{" "}
                    <span className="text-[#111111] font-medium">
                      Nazrul Geeti
                    </span>{" "}
                    — Kazi Nazrul Islam&apos;s <em>Raag-Pradhan</em>{" "}
                    compositions that weave classical ragas such as{" "}
                    <em>Behag</em>, <em>Bageshree</em>, and{" "}
                    <em>Ahir Bhairab</em> into Bengali poetic expression.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-300">
                  {musicalTraditions.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-sans px-2.5 py-1 rounded bg-rubric/10 text-rubric border border-rubric/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Philosophy, Political Economy & Cognitive Psychology */}
            <ScrollReveal delay={0.16}>
              <div className="p-7 bg-[#ffffff]/85 border border-rubric/25 hover:bg-[#fafafa] transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 bg-rubric/10 border border-rubric/25 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-rubric" />
                    </div>
                    <span className="text-xs font-sans px-2.5 py-1 bg-rubric/10 text-rubric border border-rubric/25">
                      Philosophy · Economy · Psychology
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-[#111111] mb-2.5">
                    Philosophy, Political Economy &amp; Self-Cybernetics
                  </h2>
                  <p className="text-sm text-[#282828] leading-relaxed mb-5">
                    Reading across classical philosophy, moral &amp; political
                    economy, and goal-directed psychology — studying how{" "}
                    <span className="text-[#111111] font-medium">Plato</span>{" "}
                    and{" "}
                    <span className="text-[#111111] font-medium">
                      Immanuel Kant
                    </span>{" "}
                    frame reason and epistemology,{" "}
                    <span className="text-[#111111] font-medium">
                      Adam Smith
                    </span>{" "}
                    on emergent order,{" "}
                    <span className="text-[#111111] font-medium">
                      Friedrich Nietzsche
                    </span>{" "}
                    on value and agency, and{" "}
                    <span className="text-[#111111] font-medium">
                      Maxwell Maltz
                    </span>{" "}
                    (<em>Psycho-Cybernetics</em>) on feedback-driven self-image.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-300">
                  {readingThinkers.map((author) => (
                    <span
                      key={author}
                      className="text-xs font-sans px-2.5 py-1 rounded bg-rubric/10 text-rubric border border-rubric/20"
                    >
                      {author}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.25}>
            <div className="p-6 md:p-8 paper backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-5">
                <Compass className="w-4 h-4 text-rubric" />
                <h2 className="text-sm font-sans text-[#111111] uppercase tracking-wider">
                  Field Notes
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {fieldNotes.map((note) => (
                  <div
                    key={note.label}
                    className="p-4 bg-neutral-50 border border-neutral-300"
                  >
                    <p className="text-xs font-sans text-rubric uppercase tracking-wider mb-1">
                      {note.label}
                    </p>
                    <p className="text-sm text-[#222222]">{note.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}

export const scholarProfile =
  "https://scholar.google.com/citations?user=8Zb7tHgAAAAJ&hl=en";

export interface CoAuthorProfile {
  name: string;
  aliases: string[];
  scholarUrl: string;
  scholarId: string;
  papers: string[];
}

export const coAuthors: CoAuthorProfile[] = [
  {
    name: "Dr. Prithwineel Paul",
    aliases: ["Prithwineel Paul"],
    scholarUrl:
      "https://scholar.google.com/citations?hl=en&user=DYqUKZMAAAAJ&view_op=list_works&sortby=pubdate",
    scholarId: "DYqUKZMAAAAJ",
    papers: ["W1", "J2", "J3", "J5", "W2", "W3"],
  },
  {
    name: "Dr. D. Sobya",
    aliases: ["D. Sobya"],
    scholarUrl: "https://scholar.google.com/citations?user=hc5NaiEAAAAJ&hl=en",
    scholarId: "hc5NaiEAAAAJ",
    papers: ["J1"],
  },
  {
    name: "Prof. Ferrante Neri",
    aliases: ["Ferrante Neri"],
    scholarUrl: "https://scholar.google.com/citations?user=h0JDq7sAAAAJ&hl=en",
    scholarId: "h0JDq7sAAAAJ",
    papers: ["J3"],
  },
  {
    name: "Prof. Gexiang Zhang",
    aliases: ["Gexiang Zhang"],
    scholarUrl: "https://scholar.google.com/citations?user=R2th41cAAAAJ&hl=en",
    scholarId: "R2th41cAAAAJ",
    papers: ["J3"],
  },
  {
    name: "Dr. David Orellana-Martín",
    aliases: ["David Orellana-Martín", "David Orellana Martín"],
    scholarUrl: "https://scholar.google.com/citations?user=20vey8cAAAAJ&hl=es",
    scholarId: "20vey8cAAAAJ",
    papers: ["J3"],
  },
  {
    name: "Antonio Ramírez de Arellano Marrero",
    aliases: ["Antonio Ramírez de Arellano Marrero", "Antonio Ramírez Marrero"],
    scholarUrl: "https://scholar.google.com/citations?user=a9DmsfAAAAAJ&hl=es",
    scholarId: "a9DmsfAAAAAJ",
    papers: ["J3"],
  },
  {
    name: "Prof. Agustín Riscos-Núñez",
    aliases: ["Agustín Riscos-Núñez", "Agustín Riscos Núñez"],
    scholarUrl: "https://scholar.google.com/citations?user=iBOvTD8AAAAJ&hl=es",
    scholarId: "iBOvTD8AAAAJ",
    papers: ["J3"],
  },
];

export function getCoAuthorScholarUrl(authorName: string): string | undefined {
  const match = coAuthors.find(
    (c) => c.name === authorName || c.aliases.includes(authorName),
  );
  return match?.scholarUrl;
}

export interface Publication {
  id: string;
  code: string;
  type: "Journal Article" | "Workshop Paper";
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: number;
  status: string;
  location?: string;
  doi?: string;
  arxiv?: string;
  primaryClass?: string;
  url?: string;
  pdfUrl?: string;
  urlLabel?: string;
  bibtex?: string;
}

export const publications: Publication[] = [
  {
    id: "sarkar2026sartopoguard",
    code: "J1",
    type: "Journal Article",
    title:
      "SAR-TopoGuard: Training-Free, Speckle-Aware Topological Verification for Structure-Preserving SAR-to-Optical Translation",
    authors: [
      "Satabarto Sarkar",
      "Debojyoti Ghosh",
      "Subhranil Biswas",
      "Kaustav Mandal",
      "D. Sobya",
    ],
    venue: "IEEE Geoscience and Remote Sensing Letters",
    venueShort: "IEEE GRSL",
    year: 2026,
    status: "Accepted and Published",
    doi: "10.1109/LGRS.2026.3753492",
    url: "https://doi.org/10.1109/LGRS.2026.3753492",
    urlLabel: "DOI: 10.1109/LGRS.2026.3753492",
    bibtex: `@article{sarkar2026sartopoguard,
  author  = {Sarkar, Satabarto and Ghosh, Debojyoti and Biswas, Subhranil and Mandal, Kaustav and Sobya, D.},
  title   = {{SAR-TopoGuard}: Training-Free, Speckle-Aware Topological Verification for Structure-Preserving {SAR}-to-Optical Translation},
  journal = {IEEE Geoscience and Remote Sensing Letters},
  year    = {2026},
  doi     = {10.1109/LGRS.2026.3753492},
  note    = {Accepted and Published}
}`,
  },
  {
    id: "sarkar2026pricing",
    code: "W1",
    type: "Workshop Paper",
    title: "Pricing Symbolic Rules by What GNNs Leave Unlearned",
    authors: ["Satabarto Sarkar", "Prithwineel Paul"],
    venue: "Workshop on Graph Machine Learning (GraphML) at ACML 2026",
    venueShort: "GraphML @ ACML 2026",
    year: 2026,
    status: "Accepted",
    location: "Melbourne, Australia",
    arxiv: "2611.12446",
    primaryClass: "cs.NE",
    url: "https://arxiv.org/abs/2611.12446",
    urlLabel: "arXiv:2611.12446",
    bibtex: `@inproceedings{sarkar2026pricing,
  author    = {Sarkar, Satabarto and Paul, Prithwineel},
  title     = {Pricing Symbolic Rules by What {GNNs} Leave Unlearned},
  booktitle = {Workshop on Graph Machine Learning (GraphML) at ACML 2026},
  address   = {Melbourne, Australia},
  year      = {2026},
  eprint    = {2611.12446},
  archivePrefix = {arXiv},
  primaryClass  = {cs.NE}
}`,
  },
  {
    id: "w2-sparsity-free",
    code: "W2",
    type: "Workshop Paper",
    title:
      "When Is Sparsity Free? Adaptive Firing Conditions for Closed-Form, Seed-Free Time-Series Forecasting",
    authors: ["Satabarto Sarkar", "Prithwineel Paul"],
    venue: "4th Workshop on AI for Time Series Analysis (AI4TS) at AAAI-27",
    venueShort: "AI4TS @ AAAI-27",
    year: 2027,
    location: "Montréal, Canada",
    status: "Accepted",
  },
  {
    id: "w4-nesy-symmetry",
    code: "W4",
    type: "Workshop Paper",
    title:
      "Where Neuro-Symbolic Learners Get Stuck: Program Symmetry, Saddle Selection, and Fold Minima in Concept Grounding",
    authors: ["Satabarto Sarkar"],
    venue:
      "Workshop on Neuro-Symbolic AI and Foundation Models (NeSy-FM) at AAAI-27",
    venueShort: "NeSy-FM @ AAAI-27",
    year: 2027,
    location: "Montréal, Canada",
    status: "Accepted",
    url: "https://openreview.net/forum?id=SovnXv3JU2",
    urlLabel: "OpenReview",
    pdfUrl: "https://openreview.net/pdf?id=SovnXv3JU2",
  },
  {
    id: "w5-rules-instruments",
    code: "W5",
    type: "Workshop Paper",
    title:
      "Rules as Measuring Instruments: Certified, Label-Free Auditing of Foundation-Model Perception in Neuro-Symbolic Systems",
    authors: ["Satabarto Sarkar"],
    venue:
      "Workshop on Neuro-Symbolic AI and Foundation Models (NeSy-FM) at AAAI-27",
    venueShort: "NeSy-FM @ AAAI-27",
    year: 2027,
    location: "Montréal, Canada",
    status: "Accepted",
    url: "https://openreview.net/forum?id=O87vmFBe3G",
    urlLabel: "OpenReview",
    pdfUrl: "https://openreview.net/pdf?id=O87vmFBe3G",
  },
];

export const underReviewManuscripts: Publication[] = [
  {
    id: "j2-rules-gnns",
    code: "J2",
    type: "Journal Article",
    title: "Rules Are Worth What GNNs Fail to Learn",
    authors: ["Satabarto Sarkar", "Prithwineel Paul"],
    venue: "Neurocomputing (Elsevier)",
    venueShort: "Neurocomputing",
    year: 2026,
    status: "Under Review",
  },
  {
    id: "j3-fuzzy-lstm-snp",
    code: "J3",
    type: "Journal Article",
    title:
      "Fuzzy LSTM-SNP Models for Univariate Time-Series Forecasting: Takagi–Sugeno Integration at Input, Gate and Output Levels",
    authors: [
      "Satabarto Sarkar",
      "Prithwineel Paul",
      "Gexiang Zhang",
      "Ferrante Neri",
      "Antonio Ramírez de Arellano Marrero",
      "Agustín Riscos-Núñez",
      "David Orellana-Martín",
    ],
    venue: "Expert Systems with Applications (Elsevier)",
    venueShort: "Expert Systems with Applications",
    year: 2026,
    status: "Under Review",
  },
  {
    id: "j4-certified-auth",
    code: "J4",
    type: "Journal Article",
    title: "Certified Three-Way Authentication of AI-Generated Images",
    authors: ["Satabarto Sarkar"],
    venue: "Journal Manuscript",
    venueShort: "Journal",
    year: 2026,
    status: "Under Review",
  },
  {
    id: "j5-program-symmetry",
    code: "J5",
    type: "Journal Article",
    title:
      "Where Neuro-Symbolic Learners Get Stuck: Program Symmetry, Saddle Selection and Fold Minima in Concept Grounding",
    authors: ["Satabarto Sarkar", "Prithwineel Paul"],
    venue: "Neurocomputing (Elsevier)",
    venueShort: "Neurocomputing",
    year: 2026,
    status: "Under Review",
  },
  {
    id: "w3-accept-defer-flag",
    code: "W3",
    type: "Workshop Paper",
    title:
      "Accept, Defer or Flag: Certified Authentication of AI-Generated Images Against Unseen Generators and Adversarial Attacks",
    authors: ["Satabarto Sarkar", "Subhranil Biswas", "Prithwineel Paul"],
    venue: "SAFE Workshop at AAAI-27",
    venueShort: "SAFE @ AAAI-27",
    year: 2027,
    location: "Montréal, Canada",
    status: "Under Review",
  },
];

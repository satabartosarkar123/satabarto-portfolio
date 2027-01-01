interface CollaboratorLink {
  name: string;
  url: string;
}

interface ResearchProject {
  id: string;
  topic: string;
  title: string;
  period: string;
  role: string;
  advisors?: CollaboratorLink[];
  collaborators?: CollaboratorLink[];
  outputRefs: string[];
  bullets: string[];
}

export const researchProjects: ResearchProject[] = [
  {
    id: "sar",
    topic: "Verifying satellite imagery",
    title:
      "SAR-TopoGuard — Training-Free Verification of SAR-to-Optical Generators",
    period: "Jul 2026 – Nov 2026",
    role: "First & Corresponding Author",
    advisors: [
      {
        name: "Dr. D. Sobya",
        url: "https://scholar.google.com/citations?user=hc5NaiEAAAAJ&hl=en",
      },
    ],
    outputRefs: ["J1"],
    bullets: [
      "Designed a zero-parameter reliability layer for frozen SAR-to-optical translators: K=5 stochastic candidates (MC dropout for GANs, noise seeds for diffusion), a speckle-aware verifier (GMC − w·HFI) and a SAR-guided high-frequency gate; 0.40 ms and 0.05 GFLOPs per patch.",
      "Built a leakage-free evaluation on SEN1-2 and SEN12MS: scene-disjoint splits, two out-of-distribution sets, 5 generators (Pix2Pix, CycleGAN, CUT, COP-GEN, COP-GEN-Beta), 12 trained GANs over 3 seeds, paired Wilcoxon tests and 10k-resample bootstrap CIs.",
      "Improved every backbone on all three test sets (p < 10⁻⁶; up to +0.33 dB PSNR on diffusion; SSIM gains on all 200 cross-dataset images) and showed when verifier selection helps (diverse diffusion samples) versus when gating does.",
    ],
  },
  {
    id: "spiking",
    topic: "Low-energy forecasting",
    title:
      "Event-Driven Spiking Neural P Networks for Ultra-Low-Energy Forecasting",
    period: "Oct 2026 – Present",
    role: "Lead Researcher",
    advisors: [
      {
        name: "Dr. Prithwineel Paul",
        url: "https://scholar.google.com/citations?hl=en&user=DYqUKZMAAAAJ&view_op=list_works&sortby=pubdate",
      },
    ],
    outputRefs: ["W2"],
    bullets: [
      "Proved that recent SNP-inspired forecasters (LSTM-SNP and gated variants) have lost the firing condition, and designed an event-driven SNP network that restores it, with a closed-form, seed-free fit, exact leave-one-out selection of sparsity per series, and an exact 8-bit integer spiking version.",
      "Proved an approximation bound for sparse firing conditions, an exact synaptic-operation count, a spike-code error bound and an oracle inequality under β-mixing dependence.",
      "Benchmarked against 58 deep, spiking, reservoir, kernel, fuzzy and foundation models on 14 series, long-horizon benchmarks and all 100,000 M4 series: first on every chaotic series, second of 21 models at published configurations, ~33 nJ per forecast with 6–24% of neurons firing.",
    ],
  },
  {
    id: "graph",
    topic: "Symbolic rules in graph networks",
    title: "Learnability Theory and Discovery of Symbolic Rules for GNNs",
    period: "Oct 2026 – Nov 2026",
    role: "Corresponding Author",
    advisors: [
      {
        name: "Dr. Prithwineel Paul",
        url: "https://scholar.google.com/citations?hl=en&user=DYqUKZMAAAAJ&view_op=list_works&sortby=pubdate",
      },
    ],
    outputRefs: ["J2", "W1"],
    bullets: [
      "Proved an information-theoretic learnability law: a symbolic rule is worth exactly the label information I(Y; S | T) the trained GNN fails to learn, with computable bounds and a Fano certificate.",
      "Designed out-of-fold rule discovery with 1,000-permutation nulls and Westfall–Young FWER control; it rediscovered ZINC's hidden ring term in 3 independent runs (p_adj = 0.001) and beat expert cycle counts (MAE 0.120 vs 0.131).",
      "Validated on 23 real datasets with pre-registered checks and a frozen held-out evaluation; never significantly worse than baselines, +0.035 ROC-AUC on BBBP.",
    ],
  },
  {
    id: "authentication",
    topic: "Authenticating AI-generated images",
    title: "Certified Three-Way Authentication of AI-Generated Images",
    period: "Oct 2026 – Nov 2026",
    role: "Lead Researcher",
    outputRefs: ["J4", "W3"],
    bullets: [
      "Built an accept / defer / flag detector for images from unseen generators, combining randomized smoothing (Clopper–Pearson bounds), rough-set three-way decisions and conformal risk control over generators.",
      "Certified 92.2% of real images at a 2.3% generator-averaged accept error; 0 certificate violations in 10,400 attacked checks; at α = 2% still accepts 80–92% of reals across 3 backbones where Cohen-style smoothing accepts 0%.",
    ],
  },
  {
    id: "symmetry",
    topic: "Why neuro-symbolic learning stalls",
    title: "Program Symmetry and Optimisation Traps in Neuro-Symbolic Learning",
    period: "Oct 2026 – Nov 2026",
    role: "Lead Researcher",
    outputRefs: ["J5", "W4"],
    bullets: [
      "Developed a symmetry theory of concept grounding: program automorphisms predict stuck states with closed-form losses (146 traps within 3% of prediction) and the order of symmetry breaking (554/557 visual-Sudoku networks).",
      "Ran 9 preregistered studies (5,800+ networks; MNIST, Fashion, KMNIST, SVHN, CIFAR-10, visual Sudoku); a closed-form annealing schedule raised correct grounding from 0.23 to 0.68, and the method beat NeuPSL and A-NeSI on ViSudo-PC (AuROC 0.995 vs 0.88).",
    ],
  },
  {
    id: "fuzzy",
    topic: "Fuzzy LSTM-SNP forecasting",
    title: "Neuro-Fuzzy Recurrent Systems for Time-Series Forecasting",
    period: "2025 – 2026",
    role: "Lead Student Researcher",
    outputRefs: ["J3"],
    collaborators: [
      {
        name: "Prithwineel Paul",
        url: "https://scholar.google.com/citations?hl=en&user=DYqUKZMAAAAJ&view_op=list_works&sortby=pubdate",
      },
      {
        name: "Ferrante Neri",
        url: "https://scholar.google.com/citations?user=h0JDq7sAAAAJ&hl=en",
      },
      {
        name: "Gexiang Zhang",
        url: "https://scholar.google.com/citations?user=R2th41cAAAAJ&hl=en",
      },
      {
        name: "David Orellana Martín",
        url: "https://scholar.google.com/citations?user=20vey8cAAAAJ&hl=es",
      },
      {
        name: "Antonio Ramírez Marrero",
        url: "https://scholar.google.com/citations?user=a9DmsfAAAAAJ&hl=es",
      },
      {
        name: "Agustín Riscos Núñez",
        url: "https://scholar.google.com/citations?user=iBOvTD8AAAAJ&hl=es",
      },
    ],
    bullets: [
      "Formulated and benchmarked 4 Takagi–Sugeno fuzzy-inference integration topologies in SNP-inspired recurrent memory, with closed-form finite-horizon state and Lipschitz perturbation bounds.",
      "Evaluated on 4 series with 60 seeds per configuration against 10 baselines; best cross-domain RMSE via selective inductive-bias placement (6.57% lower on Milk Production) and sub-0.11% degradation under 10% input noise.",
    ],
  },
];

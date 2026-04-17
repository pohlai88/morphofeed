/**
 * Site copy sourced from:
 * - src/_docs/benchmark_based_website_redesign_brief.md
 * - src/_docs/product-line/morphofeed.md
 */

/** Benchmark §2, §12 — differentiating thesis */
export const thesis = {
  structural: "We do not start from a by-product. We start from trapped structural value.",
  finalQuestion: "Why does this company exist if ordinary fermentation already exists?",
  finalAnswer:
    "Because it does not merely ferment materials. It redesigns the structural expression of value.",
} as const;

/** Benchmark §4 — headline + subheadline */
export const hero = {
  headline: "We redesign feed ingredients from structure first.",
  subheadline:
    "We study how value is structurally trapped inside feed materials, then engineer fermentation, fractionation, retention, and specification backward from the ingredient the market should use.",
} as const;

/** Benchmark §7.2 */
export const plateauSection = {
  eyebrow: "Structural limitation",
  title: "Why conventional ingredients plateau",
  intro:
    "Many feed materials contain value, but express it poorly. The site’s logic starts from where ordinary ingredients stop performing.",
  points: [
    {
      label: "Structural lock-up",
      text: "Nutrients and function remain bound in morphology that standard processing does not unlock predictably.",
    },
    {
      label: "ANF burden",
      text: "Anti-nutritional and stability constraints blunt formulation performance and predictability.",
    },
    {
      label: "Unstable expression",
      text: "Batch-to-batch drift without specification-grade control of retained and removed fractions.",
    },
    {
      label: "Digestibility kinetics",
      text: "Release and access do not match the performance window the animal actually uses.",
    },
    {
      label: "Wrong morphology for stage",
      text: "Material logic is misaligned with species, life stage, and the ration context.",
    },
  ],
} as const;

/** Benchmark §7.3 — heritage bridge */
export const heritageBridgeSection = {
  eyebrow: "Heritage and execution",
  title: "Ancient fermentation, modern architecture",
  intro:
    "Fermentation is among the oldest transformation technologies in human civilization. Long before modern bioprocess language, fermentation was understood as controlled transformation — including traditions where it matured into a civilization-scale craft. That intelligence is not nostalgia: it is a precursor to rigorous industrial design.",
  columns: [
    {
      title: "Deep fermentation intelligence",
      body: "Chinese fermentation heritage exemplifies how transformation was practiced as disciplined material intelligence — respectfully referenced here as intellectual history, not exotic branding.",
    },
    {
      title: "Translation into modern systems",
      body: "That logic translates into modern strain strategy, bioprocess control, retained-value design, fractionation, and commercial ingredient architecture — not folklore, but engineering.",
    },
    {
      title: "European industrial seriousness",
      body: "Execution is framed with Spanish-rooted industrial confidence and European manufacturing rigor: process credibility, technical maturity, understated warmth, and global ambition.",
    },
  ],
} as const;

/** Benchmark §7.4 — doctrine */
export const doctrineSection = {
  eyebrow: "MorphoFeed doctrine",
  title: "SKU logic, not process stories",
  intro:
    "MorphoFeed means the internal structure of feed materials, the architecture of nutrient access, and the conversion of hidden value into designed value — fermentation as a tool, not the headline.",
  steps: [
    "We start from the intended ingredient.",
    "We identify trapped value.",
    "We design what to retain and what to remove.",
    "We choose fermentation as one tool among several.",
    "We build final SKU logic, not process stories.",
  ],
} as const;

/** Benchmark §7.5 — product families */
export const productArchitectureSection = {
  eyebrow: "Product architecture",
  title: "Portfolio families",
  intro:
    "The portfolio is organized as ingredient-system families — each named for the structural or functional job it performs in feed, not for a single commodity input.",
  families: [
    {
      slug: "mannan-functional-systems",
      name: "Mannan Functional Systems",
      shortLabel: "Mannan",
      discipline: "Carbohydrate interface and mannan-related functional logic for formulation fit.",
    },
    {
      slug: "bran-transformation-systems",
      name: "Bran Transformation Systems",
      shortLabel: "Bran",
      discipline:
        "Structural grain value reinterpreted through controlled transformation and fraction discipline.",
    },
    {
      slug: "fast-protein-systems",
      name: "Fast Protein Systems",
      shortLabel: "Fast protein",
      discipline: "Protein expression tuned for digestibility kinetics and application behavior.",
    },
    {
      slug: "postbiotic-functional-systems",
      name: "Postbiotic Functional Systems",
      shortLabel: "Postbiotic",
      discipline:
        "Retained-function fractions with specification discipline, not generic fermentation outcomes.",
    },
    {
      slug: "energy-carrier-systems",
      name: "Energy / Carrier Systems",
      shortLabel: "Energy / carrier",
      discipline:
        "Energy delivery and matrix behavior designed for real ration and mixing constraints.",
    },
    {
      slug: "custom-bioactive-systems",
      name: "Custom Bioactive Systems",
      shortLabel: "Custom bioactive",
      discipline:
        "Co-developed bioactive lines for specific programs, species, or market requirements.",
    },
  ],
} as const;

/** Benchmark §7.7 — technical capability */
export const technicalCapabilitySection = {
  eyebrow: "Technical capability",
  title: "From characterization to formulation",
  intro:
    "Industrial credibility is expressed through disciplined capability language — not factory tourism, not generic biotech gloss.",
  capabilities: [
    {
      title: "Fermentation design",
      text: "Dominant and supplement bioprocess logic aligned to retained metabolite strategy.",
    },
    {
      title: "Fractionation",
      text: "Selective retention and removal as product architecture, not accidental output.",
    },
    {
      title: "Retained-value characterization",
      text: "Measurement that supports specification, not storytelling.",
    },
    {
      title: "Pilot-to-scale thinking",
      text: "Ideas tested against industrial reality before market promises.",
    },
    {
      title: "Specification discipline",
      text: "Outputs held to targets the feed industry can actually use.",
    },
    {
      title: "Formulation logic",
      text: "Ingredient behavior in real matrices, species, and life-stage contexts.",
    },
  ],
} as const;

/** Benchmark §7.6 — application matrix rows */
export const speciesMatrixSection = {
  eyebrow: "Species and life-stage fit",
  title: "Where families belong — application logic",
  intro:
    "No decorative cards: each row states where a portfolio family is designed to matter and why. This is positioning discipline, not iconography.",
  /** Columns: family slugs; cells: short application logic */
  rows: [
    {
      context: "Swine — nursery / grow-finish transitions",
      cells: [
        "Interface and matrix control in sensitive gut windows.",
        "Structural grain transformation for palatability and flow.",
        "Protein kinetics aligned to lean deposition phases.",
        "Postbiotic fractions where specification supports gut program design.",
        "Energy density and carrier stability in pelleted systems.",
        "Program-specific bioactives for trial-backed claims.",
      ],
    },
    {
      context: "Poultry — starter through withdrawal-aware programs",
      cells: [
        "Mannan-related logic for mucosal interface design.",
        "Bran systems where fiber morphology supports passage and microbiome context.",
        "Fast protein where amino acid release matches intake rhythm.",
        "Postbiotic architecture for defined functional positioning.",
        "Carrier systems for fat-soluble and energy packing.",
        "Custom lines for species-specific evaluation tracks.",
      ],
    },
    {
      context: "Ruminants — fiber-dominant and transition rations",
      cells: [
        "Carbohydrate interface in complex fiber matrices.",
        "Bran transformation aligned to rumen and bypass objectives.",
        "Protein systems where bypass and kinetics must be explicit.",
        "Postbiotic fractions where retention maps to program goals.",
        "Energy carriers in TMR and supplement formats.",
        "Bioactives co-developed for regional forage realities.",
      ],
    },
    {
      context: "Aquaculture — water-stable and life-stage diets",
      cells: [
        "Binding and interface behavior in extruded matrices.",
        "Transformation systems compatible with aquatic processing constraints.",
        "Protein systems tuned to species-specific digestive biology.",
        "Functional fractions where stability in water matters.",
        "Energy packaging for high-performance grow-out.",
        "Custom development for species and temperature regimes.",
      ],
    },
  ],
} as const;

/** morphofeed.md — Documented Science */
export const documentedScienceIntro = {
  eyebrow: "Documented Science",
  headline: "Mechanism-defined product lines built on reported microbial control pathways.",
  intro:
    "MorphoFeed does not ask the market to trust fermentation as a story. It builds product lines around microbial and biochemical control points that are already described in the scientific literature: quorum sensing, biofilm structure, membrane-active organic acids, bacteriocin-mediated antagonism, postbiotic function, and phage–biofilm interaction.",
  closingThesis:
    "These lines are not organized as marketing themes. They are organized as documented intervention architectures. The science does not prove that every formulation will perform equally in every species — it proves that the control points are real, studied, and usable as the foundation of serious product design.",
  supportLine:
    "Mechanisms documented in peer-reviewed science. Product performance validated by formulation, retained fraction, and application program.",
} as const;

export type ProductLineId =
  | "signalQuench"
  | "biofilmX"
  | "acidFlux"
  | "peptiCore"
  | "phagePrime"
  | "coloniQ";

export type ProductLine = {
  id: ProductLineId;
  name: string;
  tagline: string;
  platform: string;
  summary: string;
  whyItMatters: string;
  proofLine: string;
  advanced?: boolean;
};

export const productLines: ProductLine[] = [
  {
    id: "signalQuench",
    name: "SignalQuench™",
    tagline: "Quorum-quenching systems",
    platform: "Postbiome",
    summary:
      "Interference with quorum sensing — cell-density signaling used to coordinate virulence, biofilm development, and collective adaptation. Reviews describe LAB and LAB-derived molecules as capable of interfering with pathogen quorum sensing systems.",
    whyItMatters:
      "If signaling is disrupted early enough, the target is coordinated behavior: virulence expression, communal persistence, and early biofilm programming — more precise than generic pathogen language.",
    proofLine:
      "Documented science: quorum sensing regulates collective bacterial behavior, including biofilm-associated and virulence-related programs; LAB-derived molecules have reported quorum-interference potential.",
  },
  {
    id: "biofilmX",
    name: "BiofilmX™",
    tagline: "Biofilm-destabilization systems",
    platform: "BioActive + Postbiome",
    summary:
      "Microbial persistence is often structural. Biofilms are EPS-embedded communities; formation is strongly tied to quorum sensing. LAB biofilms and LAB-derived bioactives are studied as counteracting pathogenic biofilms.",
    whyItMatters:
      "Once biofilm architecture exists, ordinary antimicrobial logic often underperforms. This line targets the protective structure shielding microbes from control efforts.",
    proofLine:
      "Documented science: biofilm formation is QS-linked, and LAB-derived bioactive systems are being studied as antibiofilm tools.",
  },
  {
    id: "acidFlux",
    name: "AcidFlux™",
    tagline: "Membrane-active acid systems",
    platform: "Postbiome",
    summary:
      "Weak organic acids in undissociated form diffuse across the membrane, acidify the cytoplasm, and force energy expenditure on pH homeostasis — membrane and intracellular energetics, not mere pH.",
    whyItMatters:
      "Acid-active retained fractions deserve mechanism-defined positioning rather than generic fermentation outcomes.",
    proofLine:
      "Documented science: undissociated organic acids are lipid-permeable, cross bacterial membranes, acidify the cytoplasm, and increase cellular energy burden through proton export and pH homeostasis stress.",
  },
  {
    id: "peptiCore",
    name: "PeptiCore™",
    tagline: "Bacteriocin-active systems",
    platform: "Postbiome",
    summary:
      "Retained peptide-active fractions around LAB bacteriocins — ribosomally synthesized antimicrobial peptides with application potential including GI health, antimicrobial action, and animal production contexts.",
    whyItMatters:
      "Antagonistic peptide biology — specific and scientifically legible, not a vague functional peptide story.",
    proofLine:
      "Documented science: LAB bacteriocins are antimicrobial peptides with reported relevance to gastrointestinal health, veterinary medicine, and microbial control programs.",
  },
  {
    id: "phagePrime",
    name: "PhagePrime™",
    tagline: "Phage-sensitization systems",
    platform: "BioActive",
    advanced: true,
    summary:
      "Phages studied for biofilm control through EPS degradation, penetration, and structural disruption of protected communities.",
    whyItMatters:
      "Effectiveness depends on whether populations are accessible. This line conditions the landscape — weakening barriers and improving access.",
    proofLine:
      "Documented science: bacteriophages are being actively developed for biofilm control; translation depends on target accessibility, delivery, and context.",
  },
  {
    id: "coloniQ",
    name: "ColoniQ™",
    tagline: "Colonization-control systems",
    platform: "BioActive + Postbiome",
    summary:
      "Attachment, establishment, and persistence — supported by literature on pathogen inhibition, gut barrier, host-microbe interaction, anti-adhesion, and anti-biofilm functions.",
    whyItMatters:
      "The decisive event is often establishment and persistence — sharper than vague microbial balance.",
    proofLine:
      "Documented science: postbiotic and LAB-derived bioactive systems are linked to pathogen inhibition, gut-barrier effects, and antipathogenic / anti-biofilm functions relevant to microbial establishment.",
  },
];

export const scienceReferences = [
  {
    label: "Quorum sensing and biofilm regulation (Springer)",
    url: "https://link.springer.com/article/10.1007/s00253-022-12150-3",
  },
  {
    label: "Bacteriophage-mediated approaches for biofilm control (Frontiers)",
    url: "https://www.frontiersin.org/journals/cellular-and-infection-microbiology/articles/10.3389/fcimb.2024.1428637/full",
  },
  {
    label: "Organic acids and pathogen inactivation — review (PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11339227/",
  },
  {
    label: "LAB bacteriocins — GI health and applications (MDPI)",
    url: "https://www.mdpi.com/2304-8158/13/23/3887",
  },
  {
    label: "Postbiotics in animal production (JASB)",
    url: "https://jasbsci.biomedcentral.com/articles/10.1186/s40104-022-00688-1",
  },
  {
    label: "LAB biofilms vs pathogenic biofilms (ScienceDirect)",
    url: "https://www.sciencedirect.com/science/article/pii/S2949824424002234",
  },
] as const;

export const collaborationSection = {
  eyebrow: "Collaboration / contact",
  title: "Co-develop ingredient architecture",
  intro:
    "Formulation collaboration, feed trial partnerships, product evaluation, strategic co-development, and regional distribution or manufacturing relationships.",
} as const;

/** Benchmark §8 — per-family product page */
export type ProductFamilyDetail = {
  slug: string;
  name: string;
  identity: string;
  morphologyProblem: string;
  designedValue: string;
  whereItFits: string;
  whatItIsNot: string;
  validation: string;
};

export const productFamilyDetails: Record<string, ProductFamilyDetail> = {
  "mannan-functional-systems": {
    slug: "mannan-functional-systems",
    name: "Mannan Functional Systems",
    identity:
      "Carbohydrate-interface ingredients built around mannan-related structure and how that structure behaves in real feed matrices.",
    morphologyProblem:
      "Surface and interface behavior is often treated as a label claim instead of a morphology problem — yet mucosal interface, binding, and competitive exclusion contexts depend on how carbohydrates present in the ration.",
    designedValue:
      "Fractionation and specification discipline aimed at predictable interface performance rather than generic fiber language.",
    whereItFits:
      "Species and stages where mucosal interface design, matrix stability, or carbohydrate-mediated formulation behavior materially affects outcomes.",
    whatItIsNot:
      "Not a generic prebiotic story divorced from dose, matrix, and validation; not a single actives claim without application program.",
    validation:
      "Defined analytical anchors, formulation trials, and species-stage evaluation tracks agreed with partners.",
  },
  "bran-transformation-systems": {
    slug: "bran-transformation-systems",
    name: "Bran Transformation Systems",
    identity:
      "Bran-forward systems where structural grain value is unlocked through controlled transformation rather than conventional grinding alone.",
    morphologyProblem:
      "Bran carries trapped nutrient and fiber architecture that standard milling does not fully express for the intended animal stage.",
    designedValue:
      "Controlled transformation pathways that change digestibility expression, flow characteristics, and functional retention.",
    whereItFits:
      "Diets where fiber morphology, passage, and microbial access must be co-designed with performance objectives.",
    whatItIsNot:
      "Not bran as a commodity descriptor; not sustainability filler language without structural logic.",
    validation:
      "In vitro digestibility cues, pilot-scale behavior, and farm-relevant formulation tests as programs require.",
  },
  "fast-protein-systems": {
    slug: "fast-protein-systems",
    name: "Fast Protein Systems",
    identity:
      "Protein ingredients engineered for release kinetics and amino acid accessibility aligned to intake patterns and stage needs.",
    morphologyProblem:
      "Protein value is often lost to wrong kinetics — too slow or too fast for the performance window that matters commercially.",
    designedValue:
      "Transformation and retention strategy that makes protein expression legible in formulation and in animal response.",
    whereItFits:
      "High-performance grow-out, transition diets, and species where amino acid timing is economically decisive.",
    whatItIsNot:
      "Not crude protein marketing; not a single digestibility number without formulation context.",
    validation: "Dose-response discipline, matrix stability checks, and partner-led trial design.",
  },
  "postbiotic-functional-systems": {
    slug: "postbiotic-functional-systems",
    name: "Postbiotic Functional Systems",
    identity:
      "Retained-function fractions positioned as specification-grade outputs — not as vague fermentation stories.",
    morphologyProblem:
      "Postbiotic value collapses when fractions are inconsistent and claims outrun what was retained and measured.",
    designedValue:
      "Selective retention, removal, and analytical anchors that tie function to a defined material reality.",
    whereItFits:
      "Programs where gut function positioning must survive technical review and regulatory realism.",
    whatItIsNot:
      "Not probiotic replacement language without material identity; not undifferentiated fermented powder.",
    validation:
      "Analytical panels, stability work, and species-stage evidence packages co-defined with customers.",
  },
  "energy-carrier-systems": {
    slug: "energy-carrier-systems",
    name: "Energy / Carrier Systems",
    identity:
      "Energy delivery and carrier behavior designed for mixing, stability, and industrial feed production realities.",
    morphologyProblem:
      "Energy is often specified as a number while ignoring how carriers behave in heat, shear, and storage — where value silently disappears.",
    designedValue:
      "Matrix-aware design: how lipids and carriers interact with minerals, fiber, and process conditions.",
    whereItFits:
      "High-energy rations, pelleted systems, and applications where separation, oxidation, or handling losses matter.",
    whatItIsNot: "Not generic fat spraying; not energy density without process discipline.",
    validation: "Process window testing, oxidative stability tracks, and formulation fit studies.",
  },
  "custom-bioactive-systems": {
    slug: "custom-bioactive-systems",
    name: "Custom Bioactive Systems",
    identity:
      "Co-developed bioactive architectures for partners with explicit targets, constraints, and commercial timelines.",
    morphologyProblem:
      "Off-catalog ingredients often fail because the morphology problem was never jointly defined.",
    designedValue:
      "Joint definition of retained function, removal discipline, and specification gates — then build backward.",
    whereItFits:
      "Strategic programs requiring exclusivity windows, regional constraints, or species-specific innovation tracks.",
    whatItIsNot: "Not speculative R&D theater; not custom without measurable acceptance criteria.",
    validation:
      "Stage-gated milestones: characterization, pilot, scale, and claims discipline aligned to market entry.",
  },
};

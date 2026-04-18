/**
 * Photo registry: Unsplash WebP under `/images/photos/`, and SVG biotechnology
 * concept art under `/images/product-lines/` (aligned to `src/_docs/product-line/morphofeed.md`).
 */

export type PhotoCreditData = {
  photographer: string;
  profileUrl: string;
  photoUrl: string;
  /** Site-generated SVG art — `PhotoCredit` omits Unsplash wording. */
  isIllustration?: boolean;
};

/** Pinned Unsplash image ids (full suffix after `photo-`). */
const IDS = {
  heritageGrain: "1625246333195-78d9c38ad449",
  heritageLab: "1532187863486-abf9dbad1b69",
  heritageIndustrial: "1582719471384-894fbb16e074",
  farm01: "1500382017468-9049fed747ef",
  farm02: "1464226184884-fa280b87c399",
  farm03: "1471193945509-9ad0617afabf",
  industrialAerial: "1582719508461-905c673771fd",
} as const;

export const creditUnsplashGeneric = (): PhotoCreditData => ({
  photographer: "Unsplash",
  profileUrl: "https://unsplash.com",
  photoUrl: "https://unsplash.com/license",
});

export const creditMorphoIllustration = (): PhotoCreditData => ({
  photographer: "MorphoFeed",
  profileUrl: "https://morphofeed.com",
  photoUrl: "https://morphofeed.com",
  isIllustration: true,
});

function creditFor(_idKey: keyof typeof IDS): PhotoCreditData {
  return creditUnsplashGeneric();
}

export type PhotoAsset = {
  src: string;
  alt: string;
  credit: PhotoCreditData;
  /** `illustration` for SVG art; otherwise Unsplash id suffix. */
  unsplashPhotoId: string;
};

function photoAsset(idKey: keyof typeof IDS, filename: string, alt: string): PhotoAsset {
  return {
    src: `/images/photos/${filename}`,
    alt,
    credit: creditFor(idKey),
    unsplashPhotoId: IDS[idKey],
  };
}

function illustrationAsset(filename: string, alt: string): PhotoAsset {
  return {
    src: `/images/product-lines/${filename}`,
    alt,
    credit: creditMorphoIllustration(),
    unsplashPhotoId: "illustration",
  };
}

/** Documented Science section hero — generic mechanism axes (not a stock lab photo). */
export const DOC_SCIENCE_HERO: PhotoAsset = illustrationAsset(
  "mf-doc-science-hero.svg",
  "Abstract microbial control pathways and mechanism axes — generic biotechnology concept illustration",
);

/**
 * Documented Science product lines — one SVG per mechanism (see `product-line/morphofeed.md`).
 */
export const PRODUCT_LINE_HERO = {
  signalQuench: illustrationAsset(
    "signal-quench.svg",
    "Quorum sensing and cell-density signaling — conceptual biotechnology illustration",
  ),
  biofilmX: illustrationAsset(
    "biofilm-x.svg",
    "Biofilm matrix, EPS, and community structure — conceptual illustration",
  ),
  acidFlux: illustrationAsset(
    "acid-flux.svg",
    "Lipid membrane, organic acids, and proton flux — conceptual illustration",
  ),
  peptiCore: illustrationAsset(
    "pepti-core.svg",
    "Peptide chain and bacteriocin-antagonism concept — illustration",
  ),
  phagePrime: illustrationAsset(
    "phage-prime.svg",
    "Bacteriophage, biofilm access, and EPS — conceptual illustration",
  ),
  colonyQ: illustrationAsset(
    "colony-q.svg",
    "Surface attachment, establishment, and persistence — conceptual illustration",
  ),
};

/** Standardized WebP for heritage journey, species, and non–product-line contexts. */
export const MF_PHOTOS = {
  heritageGrain: photoAsset("heritageGrain", "mf-heritage-grain.webp", "Crop field at sunrise — grain and feed-material context"),
  heritageLab: photoAsset("heritageLab", "mf-heritage-lab.webp", "Laboratory glassware and research workspace"),
  heritageIndustrial: photoAsset(
    "heritageIndustrial",
    "mf-heritage-industrial.webp",
    "Industrial interior with structured lighting — precision manufacturing context",
  ),
  farm01: photoAsset("farm01", "mf-farm-01.webp", "Green agricultural crop field"),
  farm02: photoAsset("farm02", "mf-farm-02.webp", "Cultivated crop rows on farmland"),
  farm03: photoAsset("farm03", "mf-farm-03.webp", "Irrigated agricultural landscape"),
  industrialAerial: photoAsset(
    "industrialAerial",
    "mf-industrial-aerial.webp",
    "Aerial view of agricultural land and production landscape",
  ),
} as const;

/** Six distinct biotechnology illustrations for portfolio / product-system references. */
export const MF_PRODUCT_CARD_VISUALS: readonly PhotoAsset[] = [
  PRODUCT_LINE_HERO.signalQuench,
  PRODUCT_LINE_HERO.biofilmX,
  PRODUCT_LINE_HERO.acidFlux,
  PRODUCT_LINE_HERO.peptiCore,
  PRODUCT_LINE_HERO.phagePrime,
  PRODUCT_LINE_HERO.colonyQ,
];

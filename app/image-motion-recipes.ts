export type ImageFit = "cover" | "contain";

export type SoftImageMask = {
  /** A feathered CSS mask. Multiple gradients may be comma-separated. */
  image: string;
  position?: string;
  size?: string;
  repeat?: "repeat" | "no-repeat";
};

export type LayerMotionRecipe = {
  id: string;
  mask: SoftImageMask;
  /** Maximum desktop pointer displacement. Signed values choose the direction. */
  pointer: { xPx: number; yPx: number };
  idle?: {
    xPx: number;
    yPx: number;
    periodMs: number;
    phase?: number;
  };
  breath?: {
    min: number;
    max: number;
    periodMs: number;
    phase?: number;
  };
  transformOrigin?: string;
  opacity?: number;
};

type AccentBase = {
  id: string;
  durationMs: number;
  phase?: number;
  opacity: number;
  focusBoost?: number;
  color?: string;
};

export type PathMotionAccent = AccentBase & {
  kind: "path";
  /** SVG path in a 0 0 100 100 coordinate system, aligned to a feature already in the image. */
  d: string;
  strokeWidth?: number;
  dash?: string;
};

export type GlintMotionAccent = AccentBase & {
  kind: "glint";
  /** A short route over an existing reflective edge such as silver jewellery or a loom thread. */
  d: string;
  strokeWidth?: number;
  segment?: string;
};

export type RippleMotionAccent = AccentBase & {
  kind: "ripple";
  /** Normalized center and full ellipse size, both relative to the rendered frame. */
  center: readonly [number, number];
  size: readonly [number, number];
  strokeWidth?: number;
};

export type MotionAccent = PathMotionAccent | GlintMotionAccent | RippleMotionAccent;

export type ImageMotionRecipe = {
  fit: ImageFit;
  objectPosition: string;
  fallbackColor: string;
  /** The base image remains fixed. An empty array intentionally disables fake depth. */
  layers: readonly LayerMotionRecipe[];
  focus?: {
    center: readonly [number, number];
    radius: number;
  };
  accents?: readonly MotionAccent[];
  timing?: {
    fadeMs?: number;
    reducedFadeMs?: number;
    lerp?: number;
    mobileScale?: number;
  };
};

const DEFAULT_TIMING = {
  fadeMs: 600,
  reducedFadeMs: 200,
  lerp: 0.055,
  mobileScale: 0.35,
} as const;

const PATH_GOLD = "rgb(244 217 164 / 0.8)";
const WATER_PALE = "rgb(222 239 228 / 0.72)";
const SILVER = "rgb(255 249 232 / 0.88)";

const withDefaults = (recipe: Omit<ImageMotionRecipe, "timing"> & { timing?: ImageMotionRecipe["timing"] }) => ({
  ...recipe,
  timing: { ...DEFAULT_TIMING, ...recipe.timing },
}) satisfies ImageMotionRecipe;

const fixedArtwork = (
  objectPosition: string,
  accents: readonly MotionAccent[],
  fallbackColor = "#102f35",
): ImageMotionRecipe => withDefaults({
  fit: "contain",
  objectPosition,
  fallbackColor,
  layers: [],
  accents,
});

const stillPortrait = (
  objectPosition: string,
  glintPath: string,
): ImageMotionRecipe => withDefaults({
  fit: "cover",
  objectPosition,
  fallbackColor: "#050505",
  layers: [],
  focus: { center: [0.52, 0.42], radius: 0.34 },
  accents: [{
    id: "silver-glint",
    kind: "glint",
    d: glintPath,
    durationMs: 8200,
    phase: 0.18,
    opacity: 0.08,
    focusBoost: 0.24,
    color: SILVER,
    strokeWidth: 0.62,
    segment: "0.045 0.955",
  }],
});

export const IMAGE_MOTION_RECIPES = {
  "/heritage/weave/zhuang-brocade-loom-binyang-hero.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 54%",
    fallbackColor: "#181611",
    layers: [{
      id: "loom-frames",
      mask: {
        image: "radial-gradient(ellipse 48% 45% at 57% 67%, #000 48%, transparent 76%)",
      },
      pointer: { xPx: -2.4, yPx: -1.4 },
      idle: { xPx: 0.8, yPx: 0.35, periodMs: 22000, phase: 0.08 },
      transformOrigin: "58% 68%",
    }],
    focus: { center: [0.58, 0.68], radius: 0.42 },
    accents: [{
      id: "warp-line",
      kind: "glint",
      d: "M 34 54 C 48 58 64 69 82 88",
      durationMs: 9000,
      opacity: 0.32,
      focusBoost: 0.2,
      color: PATH_GOLD,
      strokeWidth: 0.42,
      segment: "0.035 0.965",
    }],
  }),

  "/heritage/weave/zhuang-weaving-machines-guilin.webp": withDefaults({
    fit: "cover",
    objectPosition: "54% 50%",
    fallbackColor: "#151817",
    layers: [
      {
        id: "lower-right-warp-roll",
        mask: {
          image: "radial-gradient(ellipse 25% 34% at 78% 72%, #000 42%, rgb(0 0 0 / 0.58) 64%, transparent 82%)",
        },
        pointer: { xPx: -4, yPx: -2 },
        idle: { xPx: 0.55, yPx: 0.18, periodMs: 24000, phase: 0.15 },
        transformOrigin: "78% 72%",
      },
      {
        id: "middle-pink-warp",
        mask: {
          image: "radial-gradient(ellipse 23% 25% at 58% 47%, #000 40%, rgb(0 0 0 / 0.54) 63%, transparent 82%)",
        },
        pointer: { xPx: -2, yPx: -1 },
        idle: { xPx: 0.4, yPx: 0.12, periodMs: 23000, phase: 0.48 },
        transformOrigin: "58% 47%",
      },
    ],
    focus: { center: [0.72, 0.67], radius: 0.4 },
    accents: [{
      id: "thread-glint",
      kind: "glint",
      d: "M 51 49 C 64 58 78 70 96 89",
      durationMs: 8800,
      phase: 0.08,
      opacity: 0.1,
      focusBoost: 0.2,
      color: SILVER,
      strokeWidth: 0.42,
      segment: "0.04 0.96",
    }],
  }),

  "/heritage/weave/zhuang-brocade-wenshan-museum.webp": fixedArtwork("50% 50%", [
    {
      id: "diagonal-weave-a",
      kind: "glint",
      d: "M 19 78 L 72 38",
      durationMs: 9200,
      phase: 0.06,
      opacity: 0.1,
      focusBoost: 0.12,
      color: PATH_GOLD,
      strokeWidth: 0.34,
      segment: "0.035 0.965",
    },
    {
      id: "diagonal-weave-b",
      kind: "glint",
      d: "M 31 87 L 84 47",
      durationMs: 10400,
      phase: 0.48,
      opacity: 0.07,
      color: "rgb(242 225 203 / 0.72)",
      strokeWidth: 0.3,
      segment: "0.03 0.97",
    },
  ], "#d8d0c0"),

  "/heritage/weave/zhuang-brocades-yunnan-museum.webp": fixedArtwork("50% 50%", [{
    id: "woven-stripe",
    kind: "path",
    d: "M 17 35 C 33 32 44 38 57 34 S 77 31 87 35 M 16 55 C 31 52 45 58 58 54 S 76 51 87 55",
    durationMs: 10000,
    phase: 0.21,
    opacity: 0.28,
    focusBoost: 0.18,
    color: PATH_GOLD,
    strokeWidth: 0.36,
    dash: "0.035 0.085",
  }], "#332e24"),

  "/heritage/weave/zhuang-textile-shop-folk-village.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 52%",
    fallbackColor: "#18251e",
    layers: [
      {
        id: "tree-line",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 39%, transparent 58%)" },
        pointer: { xPx: -3, yPx: -2 },
        idle: { xPx: 0.8, yPx: 0.2, periodMs: 23000, phase: 0.31 },
      },
      {
        id: "garden-edge",
        mask: { image: "linear-gradient(to bottom, transparent 69%, rgb(0 0 0 / 0.3) 78%, #000 94%)" },
        pointer: { xPx: -6, yPx: -4 },
        idle: { xPx: 0.4, yPx: 0.18, periodMs: 20000, phase: 0.74 },
      },
    ],
    focus: { center: [0.5, 0.57], radius: 0.4 },
    accents: [],
  }),

  "/heritage/song/dong-grand-song-smithsonian-01.webp": stillPortrait(
    "51% 43%",
    "M 38 26 C 46 12 58 13 67 25 C 70 30 72 36 74 42",
  ),
  "/heritage/song/dong-grand-song-smithsonian-02.webp": withDefaults({
    fit: "cover",
    objectPosition: "53% 45%",
    fallbackColor: "#050505",
    layers: [{
      id: "black-stage-background",
      mask: {
        image: "radial-gradient(ellipse 28% 49% at 54% 48%, transparent 46%, rgb(0 0 0 / 0.42) 64%, #000 82%)",
      },
      pointer: { xPx: -2, yPx: -1 },
      idle: { xPx: 0.35, yPx: 0.1, periodMs: 24000, phase: 0.32 },
    }],
    focus: { center: [0.54, 0.42], radius: 0.34 },
    accents: [
      {
        id: "quiet-voice-arc",
        kind: "path",
        d: "M 51 53 C 55 51 59 51 63 53",
        durationMs: 8800,
        phase: 0.16,
        opacity: 0.055,
        focusBoost: 0.1,
        color: "rgb(249 232 199 / 0.7)",
        strokeWidth: 0.3,
        dash: "0.03 0.1",
      },
      {
        id: "silver-hair-glint",
        kind: "glint",
        d: "M 35 26 C 44 13 58 12 68 24 C 71 29 73 35 75 42",
        durationMs: 9400,
        phase: 0.52,
        opacity: 0.08,
        focusBoost: 0.12,
        color: SILVER,
        strokeWidth: 0.52,
        segment: "0.04 0.96",
      },
    ],
  }),
  "/heritage/song/dong-grand-song-smithsonian-03.webp": withDefaults({
    fit: "cover",
    objectPosition: "56% 40%",
    fallbackColor: "#050505",
    layers: [],
    accents: [
      {
        id: "forehead-silver-chain",
        kind: "glint",
        d: "M 34 24 C 44 15 54 15 63 23",
        durationMs: 9800,
        phase: 0.12,
        opacity: 0.08,
        color: SILVER,
        strokeWidth: 0.48,
        segment: "0.035 0.965",
      },
      {
        id: "right-hanging-silver",
        kind: "glint",
        d: "M 67 24 C 71 31 73 37 74 44",
        durationMs: 9800,
        phase: 0.62,
        opacity: 0.08,
        color: SILVER,
        strokeWidth: 0.46,
        segment: "0.035 0.965",
      },
    ],
    timing: { fadeMs: 420, lerp: 0 },
  }),

  "/heritage/song/dong-grand-song-smithsonian-04.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 46%",
    fallbackColor: "#050505",
    layers: [],
    focus: { center: [0.52, 0.4], radius: 0.46 },
    accents: [
      {
        id: "left-center-voice",
        kind: "path",
        d: "M 18 39 C 30 35 40 36 49 38",
        durationMs: 8200,
        phase: 0.17,
        opacity: 0.07,
        focusBoost: 0.1,
        color: "rgb(249 232 199 / 0.72)",
        strokeWidth: 0.3,
        dash: "0.03 0.1",
      },
      {
        id: "center-right-voice",
        kind: "path",
        d: "M 52 37 C 64 35 75 38 86 43",
        durationMs: 9000,
        phase: 0.48,
        opacity: 0.07,
        focusBoost: 0.1,
        color: "rgb(249 232 199 / 0.68)",
        strokeWidth: 0.3,
        dash: "0.03 0.1",
      },
      {
        id: "trio-silver-glint",
        kind: "glint",
        d: "M 12 25 C 21 17 28 18 34 26 M 45 23 C 53 15 61 16 68 25 M 73 26 C 81 19 88 21 93 30",
        durationMs: 9600,
        phase: 0.66,
        opacity: 0.07,
        color: SILVER,
        strokeWidth: 0.44,
        segment: "0.035 0.965",
      },
    ],
  }),

  "/heritage/song/dong-grand-song-qiandongnan-circle.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 50%",
    fallbackColor: "#65776a",
    layers: [
      {
        id: "quiet-water-edge",
        mask: { image: "linear-gradient(to bottom, #000 0%, rgb(0 0 0 / 0.48) 22%, transparent 38%)" },
        pointer: { xPx: -2.1, yPx: -1.1 },
        idle: { xPx: 0.65, yPx: 0.16, periodMs: 24000, phase: 0.18 },
      },
      {
        id: "concentric-song-circle",
        mask: { image: "radial-gradient(circle at 50% 57%, #000 44%, rgb(0 0 0 / 0.58) 57%, transparent 73%)" },
        pointer: { xPx: -4.1, yPx: -2.5 },
        idle: { xPx: 0.42, yPx: 0.15, periodMs: 22000, phase: 0.53 },
        breath: { min: 1.001, max: 1.006, periodMs: 23000, phase: 0.2 },
        transformOrigin: "50% 57%",
      },
    ],
    focus: { center: [0.5, 0.57], radius: 0.46 },
    accents: [],
  }),

  "/heritage/song/dong-grand-song-children-competition.webp": withDefaults({
    fit: "cover",
    objectPosition: "48% 46%",
    fallbackColor: "#413739",
    layers: [{
      id: "children-song-line",
      mask: { image: "radial-gradient(ellipse 49% 48% at 48% 56%, #000 44%, rgb(0 0 0 / 0.52) 63%, transparent 82%)" },
      pointer: { xPx: -3.7, yPx: -2.2 },
      idle: { xPx: 0.5, yPx: 0.16, periodMs: 23000, phase: 0.36 },
      breath: { min: 1.001, max: 1.005, periodMs: 24000, phase: 0.54 },
      transformOrigin: "48% 58%",
    }],
    focus: { center: [0.48, 0.46], radius: 0.5 },
    accents: [{
      id: "children-silver-headdresses",
      kind: "glint",
      d: "M 8 24 C 16 13 24 13 31 23 M 31 22 C 40 11 49 12 57 22 M 55 23 C 64 13 73 14 81 25 M 76 24 C 84 16 91 18 96 28",
      durationMs: 9800,
      phase: 0.28,
      opacity: 0.055,
      focusBoost: 0.11,
      color: SILVER,
      strokeWidth: 0.42,
      segment: "0.035 0.965",
    }],
  }),

  "/heritage/song/dong-grand-song-liping-panorama-hero.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 50%",
    fallbackColor: "#d8d0bf",
    layers: [
      {
        id: "panorama-far-mountains",
        mask: { image: "linear-gradient(to bottom, transparent 41%, #000 44%, #000 49%, transparent 52%)" },
        pointer: { xPx: -2, yPx: -1 },
        idle: { xPx: 0.8, yPx: 0.15, periodMs: 24000, phase: 0.18 },
      },
      {
        id: "panorama-village",
        mask: { image: "linear-gradient(to bottom, transparent 46%, #000 48%, #000 53%, transparent 56%)" },
        pointer: { xPx: -3, yPx: -2 },
        idle: { xPx: 0.45, yPx: 0.12, periodMs: 23000, phase: 0.46 },
      },
      {
        id: "panorama-near-road",
        mask: { image: "linear-gradient(to bottom, transparent 51%, #000 53%, #000 57%, transparent 60%)" },
        pointer: { xPx: -5, yPx: -3 },
        idle: { xPx: 0.3, yPx: 0.1, periodMs: 22000, phase: 0.7 },
      },
    ],
    accents: [{
      id: "low-road-line",
      kind: "path",
      d: "M 16 54 C 31 53 42 55 54 53 S 74 53 87 52",
      durationMs: 10800,
      phase: 0.22,
      opacity: 0.05,
      color: "rgb(239 221 183 / 0.66)",
      strokeWidth: 0.28,
      dash: "0.025 0.1",
    }],
  }),

  "/heritage/build/chengyang-bridge-river.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 52%",
    fallbackColor: "#28433b",
    layers: [
      {
        id: "mountain-canopy",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 35%, transparent 51%)" },
        pointer: { xPx: -2.1, yPx: -1.1 },
        idle: { xPx: 1.1, yPx: 0.25, periodMs: 23000, phase: 0.2 },
      },
      {
        id: "open-river",
        mask: { image: "radial-gradient(ellipse 48% 21% at 52% 82%, #000 42%, rgb(0 0 0 / 0.55) 64%, transparent 84%)" },
        pointer: { xPx: -3, yPx: -2 },
        idle: { xPx: 0.4, yPx: 0.18, periodMs: 19000, phase: 0.78 },
      },
    ],
    focus: { center: [0.5, 0.5], radius: 0.42 },
    accents: [
      {
        id: "bridge-eaves",
        kind: "path",
        d: "M 2 42 C 14 40 21 43 31 40 S 47 42 57 40 S 72 42 83 40 S 93 41 99 39",
        durationMs: 9000,
        phase: 0.12,
        opacity: 0.055,
        focusBoost: 0.12,
        color: PATH_GOLD,
        strokeWidth: 0.44,
        dash: "0.035 0.08",
      },
      {
        id: "river-ring",
        kind: "ripple",
        center: [0.53, 0.82],
        size: [0.2, 0.055],
        durationMs: 6200,
        phase: 0.44,
        opacity: 0.08,
        color: WATER_PALE,
        strokeWidth: 0.34,
      },
    ],
  }),

  "/heritage/build/chengyang-yongji-bridge.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 51%",
    fallbackColor: "#2a4938",
    layers: [
      {
        id: "far-hill",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 37%, transparent 53%)" },
        pointer: { xPx: -2, yPx: -1 },
        idle: { xPx: 1, yPx: 0.2, periodMs: 24000, phase: 0.33 },
      },
      {
        id: "covered-bridge",
        mask: { image: "linear-gradient(to bottom, transparent 28%, #000 39%, #000 65%, transparent 77%)" },
        pointer: { xPx: -4, yPx: -2 },
      },
    ],
    focus: { center: [0.5, 0.52], radius: 0.42 },
    accents: [{
      id: "yongji-eaves",
      kind: "path",
      d: "M 12 41 C 22 39 29 42 39 39 S 53 42 63 39 S 77 42 89 40",
      durationMs: 9200,
      opacity: 0.28,
      focusBoost: 0.3,
      color: PATH_GOLD,
      strokeWidth: 0.42,
      dash: "0.035 0.085",
    }],
  }),

  "/heritage/build/chengyang-drum-tower-hero.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 50%",
    fallbackColor: "#342820",
    layers: [],
    focus: { center: [0.52, 0.45], radius: 0.31 },
    accents: [
      {
        id: "layered-eaves",
        kind: "path",
        d: "M 38 31 L 51 26 L 65 32 M 34 39 L 51 34 L 69 40 M 30 48 L 51 42 L 73 49 M 27 57 L 51 50 L 76 58",
        durationMs: 9600,
        phase: 0.08,
        opacity: 0.055,
        focusBoost: 0.14,
        color: PATH_GOLD,
        strokeWidth: 0.34,
        dash: "0.03 0.085",
      },
      {
        id: "crowd-silver-glint",
        kind: "glint",
        d: "M 60 78 C 69 73 78 74 88 80",
        durationMs: 10400,
        phase: 0.56,
        opacity: 0.055,
        color: SILVER,
        strokeWidth: 0.38,
        segment: "0.03 0.97",
      },
    ],
  }),

  "/heritage/build/chengyang-village-houses.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 50%",
    fallbackColor: "#3c3328",
    layers: [{
      id: "left-foreground-greenery",
      mask: { image: "radial-gradient(ellipse 15% 35% at 4% 61%, #000 38%, rgb(0 0 0 / 0.55) 62%, transparent 82%)" },
      pointer: { xPx: -2.6, yPx: -1.5 },
      idle: { xPx: 0.45, yPx: 0.14, periodMs: 24000, phase: 0.4 },
      transformOrigin: "4% 61%",
    }],
    focus: { center: [0.5, 0.5], radius: 0.43 },
    accents: [],
  }),

  "/heritage/build/chengyang-village-hero.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 50%",
    fallbackColor: "#34472d",
    layers: [
      {
        id: "far-ridge",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 38%, transparent 55%)" },
        pointer: { xPx: -2, yPx: -1 },
        idle: { xPx: 1.05, yPx: 0.2, periodMs: 24000, phase: 0.25 },
      },
      {
        id: "village-band",
        mask: { image: "linear-gradient(to bottom, transparent 31%, #000 44%, #000 72%, transparent 84%)" },
        pointer: { xPx: -3.8, yPx: -2.1 },
        idle: { xPx: 0.5, yPx: 0.18, periodMs: 22000, phase: 0.51 },
      },
      {
        id: "field-water",
        mask: { image: "linear-gradient(to bottom, transparent 73%, rgb(0 0 0 / 0.34) 84%, #000 100%)" },
        pointer: { xPx: -5.3, yPx: -2.8 },
        idle: { xPx: 0.35, yPx: 0.16, periodMs: 20000, phase: 0.72 },
      },
    ],
    focus: { center: [0.52, 0.55], radius: 0.45 },
    accents: [],
  }),

  "/heritage/build/sanjiang-drum-tower-wide.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 47%",
    fallbackColor: "#d8d7ce",
    layers: [{
      id: "tower-silhouette",
      mask: { image: "radial-gradient(ellipse 26% 51% at 50% 43%, #000 48%, rgb(0 0 0 / 0.65) 67%, transparent 84%)" },
      pointer: { xPx: -3.3, yPx: -1.9 },
      idle: { xPx: 0.5, yPx: 0.12, periodMs: 24000, phase: 0.16 },
      transformOrigin: "50% 53%",
    }],
    focus: { center: [0.5, 0.44], radius: 0.34 },
    accents: [{
      id: "tower-eaves",
      kind: "path",
      d: "M 40 24 L 50 20 L 60 24 M 36 33 L 50 28 L 64 33 M 32 43 L 50 37 L 68 43 M 28 53 L 50 46 L 72 53",
      durationMs: 9400,
      phase: 0.18,
      opacity: 0.28,
      focusBoost: 0.34,
      color: PATH_GOLD,
      strokeWidth: 0.38,
      dash: "0.03 0.075",
    }],
  }),

  "/heritage/build/chengyang-village-overview.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 52%",
    fallbackColor: "#466452",
    layers: [
      {
        id: "far-valley",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 45%, transparent 61%)" },
        pointer: { xPx: -2, yPx: -1.1 },
        idle: { xPx: 1.1, yPx: 0.25, periodMs: 24000, phase: 0.36 },
      },
      {
        id: "settlement",
        mask: { image: "radial-gradient(ellipse 42% 30% at 61% 49%, #000 43%, transparent 82%)" },
        pointer: { xPx: -3.5, yPx: -1.9 },
        idle: { xPx: 0.55, yPx: 0.16, periodMs: 22000, phase: 0.59 },
      },
    ],
    focus: { center: [0.61, 0.49], radius: 0.38 },
    accents: [],
  }),

  "/heritage/landscape/guilin-li-river-hero.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 53%",
    fallbackColor: "#50665a",
    layers: [{
      id: "karst-range",
      mask: { image: "linear-gradient(to bottom, transparent 12%, #000 27%, #000 76%, transparent 88%)" },
      pointer: { xPx: -2.4, yPx: -1.2 },
      idle: { xPx: 1.2, yPx: 0.22, periodMs: 24000, phase: 0.19 },
      transformOrigin: "52% 64%",
    }],
    focus: { center: [0.48, 0.62], radius: 0.48 },
    accents: [{
      id: "river-ripple",
      kind: "ripple",
      center: [0.52, 0.88],
      size: [0.24, 0.045],
      durationMs: 6600,
      phase: 0.27,
      opacity: 0.15,
      color: WATER_PALE,
      strokeWidth: 0.32,
    }],
  }),

  "/heritage/landscape/guilin-li-river-view.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 52%",
    fallbackColor: "#28566b",
    layers: [{
      id: "karst-horizon",
      mask: { image: "linear-gradient(to bottom, transparent 17%, #000 31%, #000 69%, transparent 82%)" },
      pointer: { xPx: -2.3, yPx: -1.1 },
      idle: { xPx: 1.15, yPx: 0.2, periodMs: 24000, phase: 0.4 },
    }],
    focus: { center: [0.5, 0.62], radius: 0.48 },
    accents: [{
      id: "wake-ring",
      kind: "ripple",
      center: [0.7, 0.82],
      size: [0.18, 0.035],
      durationMs: 6400,
      phase: 0.53,
      opacity: 0.14,
      color: WATER_PALE,
      strokeWidth: 0.3,
    }],
  }),

  "/heritage/landscape/guilin-bamboo-rafts.webp": withDefaults({
    fit: "cover",
    objectPosition: "52% 51%",
    fallbackColor: "#45684f",
    layers: [
      {
        id: "open-sky",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 24%, transparent 39%)" },
        pointer: { xPx: -2, yPx: -1 },
        idle: { xPx: 0.75, yPx: 0.14, periodMs: 24000, phase: 0.22 },
      },
      {
        id: "open-water",
        mask: { image: "radial-gradient(ellipse 42% 26% at 68% 75%, #000 40%, rgb(0 0 0 / 0.5) 64%, transparent 83%)" },
        pointer: { xPx: -3, yPx: -2 },
        idle: { xPx: 0.45, yPx: 0.15, periodMs: 22000, phase: 0.5 },
      },
      {
        id: "left-near-leaves",
        mask: { image: "radial-gradient(ellipse 13% 31% at 4% 55%, #000 38%, rgb(0 0 0 / 0.5) 61%, transparent 82%)" },
        pointer: { xPx: -5, yPx: -3 },
        idle: { xPx: 0.35, yPx: 0.12, periodMs: 21000, phase: 0.72 },
      },
    ],
    focus: { center: [0.45, 0.69], radius: 0.46 },
    accents: [
      {
        id: "calm-water-a",
        kind: "ripple",
        center: [0.68, 0.78],
        size: [0.2, 0.045],
        durationMs: 6800,
        phase: 0.16,
        opacity: 0.08,
        color: WATER_PALE,
        strokeWidth: 0.31,
      },
      {
        id: "calm-water-b",
        kind: "ripple",
        center: [0.78, 0.85],
        size: [0.17, 0.038],
        durationMs: 7600,
        phase: 0.61,
        opacity: 0.055,
        color: WATER_PALE,
        strokeWidth: 0.28,
      },
    ],
  }),

  "/heritage/landscape/longji-terraces-farmer.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 51%",
    fallbackColor: "#4d674a",
    layers: [
      {
        id: "far-mountain",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 35%, transparent 51%)" },
        pointer: { xPx: -2, yPx: -1 },
        idle: { xPx: 0.8, yPx: 0.16, periodMs: 24000, phase: 0.34 },
      },
      {
        id: "near-watered-terraces",
        mask: { image: "radial-gradient(ellipse 39% 25% at 70% 74%, #000 38%, rgb(0 0 0 / 0.52) 63%, transparent 83%)" },
        pointer: { xPx: -3, yPx: -2 },
        idle: { xPx: 0.4, yPx: 0.14, periodMs: 22000, phase: 0.62 },
      },
    ],
    focus: { center: [0.52, 0.62], radius: 0.5 },
    accents: [{
      id: "terrace-contours",
      kind: "path",
      d: "M 9 61 C 24 54 35 59 47 55 S 73 53 94 59 M 12 70 C 28 63 40 68 54 63 S 78 62 96 68 M 17 80 C 31 73 44 77 58 72 S 79 73 94 77",
      durationMs: 10400,
      phase: 0.14,
      opacity: 0.05,
      focusBoost: 0.12,
      color: "rgb(233 225 175 / 0.68)",
      strokeWidth: 0.3,
      dash: "0.03 0.08",
    }],
  }),

  "/heritage/landscape/longji-terraces-hero.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 51%",
    fallbackColor: "#326244",
    layers: [{
      id: "far-ridge",
      mask: { image: "linear-gradient(to bottom, #000 0%, #000 27%, transparent 45%)" },
      pointer: { xPx: -1.9, yPx: -0.9 },
      idle: { xPx: 1, yPx: 0.2, periodMs: 24000, phase: 0.27 },
    }],
    focus: { center: [0.52, 0.58], radius: 0.5 },
    accents: [{
      id: "terrace-waterlines",
      kind: "path",
      d: "M 5 48 C 19 40 32 48 45 42 S 69 39 95 47 M 4 62 C 22 53 36 60 51 54 S 76 53 97 59 M 7 77 C 25 68 39 74 55 68 S 80 67 96 73",
      durationMs: 10800,
      phase: 0.28,
      opacity: 0.25,
      focusBoost: 0.25,
      color: "rgb(229 235 189 / 0.7)",
      strokeWidth: 0.34,
      dash: "0.03 0.08",
    }],
  }),

  "/heritage/landscape/longji-terraces-spring.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 52%",
    fallbackColor: "#686c56",
    layers: [{
      id: "misty-range",
      mask: { image: "linear-gradient(to bottom, #000 0%, #000 44%, transparent 61%)" },
      pointer: { xPx: -1.8, yPx: -0.9 },
      idle: { xPx: 0.95, yPx: 0.18, periodMs: 24000, phase: 0.42 },
    }],
    focus: { center: [0.52, 0.62], radius: 0.5 },
    accents: [{
      id: "spring-contours",
      kind: "path",
      d: "M 5 57 C 21 48 35 56 48 51 S 73 49 96 56 M 7 69 C 23 61 38 67 53 61 S 79 61 95 66",
      durationMs: 10600,
      phase: 0.41,
      opacity: 0.2,
      focusBoost: 0.22,
      color: "rgb(235 227 191 / 0.64)",
      strokeWidth: 0.32,
      dash: "0.03 0.085",
    }],
  }),

  "/heritage/landscape/detian-falls-hero.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 53%",
    fallbackColor: "#1f5b45",
    layers: [
      {
        id: "open-sky",
        mask: { image: "linear-gradient(to bottom, #000 0%, #000 27%, transparent 41%)" },
        pointer: { xPx: -2, yPx: -1 },
        idle: { xPx: 0.8, yPx: 0.15, periodMs: 24000, phase: 0.32 },
      },
      {
        id: "downstream-water",
        mask: { image: "radial-gradient(ellipse 23% 24% at 55% 83%, #000 40%, rgb(0 0 0 / 0.54) 64%, transparent 83%)" },
        pointer: { xPx: -3, yPx: -2 },
        idle: { xPx: 0.4, yPx: 0.14, periodMs: 22000, phase: 0.61 },
      },
    ],
    focus: { center: [0.61, 0.69], radius: 0.36 },
    accents: [{
      id: "falling-water",
      kind: "path",
      d: "M 54 61 C 54 66 53 70 52 75 M 64 58 C 64 64 63 69 62 75 M 73 61 C 73 66 72 70 71 75",
      durationMs: 7200,
      phase: 0.1,
      opacity: 0.05,
      focusBoost: 0.12,
      color: WATER_PALE,
      strokeWidth: 0.32,
      dash: "0.035 0.085",
    }],
  }),

  "/heritage/landscape/detian-falls-wide.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 54%",
    fallbackColor: "#405347",
    layers: [],
    focus: { center: [0.58, 0.57], radius: 0.4 },
    accents: [{
      id: "mist-falls",
      kind: "path",
      d: "M 45 46 C 45 52 44 57 43 63 M 58 43 C 58 50 57 55 56 61 M 70 45 C 70 51 69 56 68 62",
      durationMs: 7600,
      phase: 0.36,
      opacity: 0.2,
      focusBoost: 0.22,
      color: WATER_PALE,
      strokeWidth: 0.38,
      dash: "0.035 0.09",
    }],
  }),

  "/heritage/landscape/detian-falls-close.webp": withDefaults({
    fit: "cover",
    objectPosition: "50% 52%",
    fallbackColor: "#4b6259",
    layers: [],
    focus: { center: [0.53, 0.55], radius: 0.43 },
    accents: [{
      id: "cascade-routes",
      kind: "path",
      d: "M 28 40 C 28 48 27 54 26 62 M 46 36 C 46 45 45 52 44 60 M 65 42 C 65 50 64 57 63 65 M 79 47 C 79 54 78 60 77 68",
      durationMs: 7400,
      phase: 0.52,
      opacity: 0.24,
      focusBoost: 0.24,
      color: WATER_PALE,
      strokeWidth: 0.4,
      dash: "0.035 0.085",
    }],
  }),
} satisfies Record<string, ImageMotionRecipe>;

const DEFAULT_COVER_RECIPE = withDefaults({
  fit: "cover",
  objectPosition: "50% 50%",
  fallbackColor: "#0a2c33",
  layers: [],
  accents: [],
});

const DEFAULT_CONTAIN_RECIPE = withDefaults({
  fit: "contain",
  objectPosition: "50% 50%",
  fallbackColor: "#0a2c33",
  layers: [],
  accents: [],
});

export function getImageMotionRecipe(src: string, width: number, height: number): ImageMotionRecipe {
  const configured = (IMAGE_MOTION_RECIPES as Record<string, ImageMotionRecipe>)[src];
  if (configured) return configured;

  const ratio = width / Math.max(height, 1);
  return ratio < 0.9 || ratio > 2.1 ? DEFAULT_CONTAIN_RECIPE : DEFAULT_COVER_RECIPE;
}

import { TextStyle } from "react-native";

/** Dégradé de fond de toute l'app, à utiliser avec BACKGROUND_GRADIENT_LOCATIONS. */
export const BACKGROUND_GRADIENT = ["#0D0D36", "#24174F", "#0B0B26"] as const;
export const BACKGROUND_GRADIENT_LOCATIONS = [0, 0.55, 1] as const;

/** Anciennes couleurs, réservées aux écrans pas encore refaits. À supprimer en phase 9. */
const LEGACY_COLORS = {
  primary: "#8BC34A",

  // Backgrounds
  background: "#0D0D36",
  cardBackground: "rgba(255, 255, 255, 0.06)",
  modalBackground: "#272D34",

  // Accents
  accentBorder: "rgba(163, 253, 1, 0.12)",
  secondary: "#3BC95F",

  // Text
  textPrimary: "#FFFFFF",
  textSecondary: "rgba(255, 255, 255, 0.55)",

  // Borders
  borderSubtle: "rgba(255, 255, 255, 0.1)",

  // Tab bar gradient
  tabBarStart: "#77778E",
  tabBarEnd: "#3D3D5C",

  // Rang podium
  rankGold: "#FFD700",
  rankSilver: "#9BA4B5",
  rankBronze: "#CD7F32",
  rankBarBg: "rgba(255, 255, 255, 0.08)",
};

/** Couleurs de design/design-system/tokens.json, qui décrit l'usage de chacune. */
export const COLORS = {
  ...LEGACY_COLORS,

  // Fonds
  bgTop: "#0D0D36",
  bgMid: "#24174F",
  bgBottom: "#0B0B26",
  bgPhoto: "#211548",
  /** bgPhoto transparent, pour le fondu : « transparent » virerait au gris. */
  bgPhotoClear: "rgba(33, 21, 72, 0)",
  sheet: "#1D1647",
  photo: "#FFFFFF",

  // Surfaces translucides, de la plus discrète à la plus présente
  surface: "rgba(255, 255, 255, 0.06)",
  surfaceControl: "rgba(255, 255, 255, 0.08)",
  surfaceStrong: "rgba(255, 255, 255, 0.1)",
  track: "rgba(255, 255, 255, 0.14)",

  // Contours
  border: "rgba(255, 255, 255, 0.09)",
  borderStrong: "rgba(255, 255, 255, 0.16)",
  borderDashed: "rgba(255, 255, 255, 0.24)",
  grip: "rgba(255, 255, 255, 0.28)",

  // Textes
  text: "#FFFFFF",
  textMuted: "#B4B0D0",

  // Vert
  accent: "#A3FD01",
  onAccent: "#0D0D36",
  accentSoft: "rgba(163, 253, 1, 0.14)",
  /** Token « accent-border » : accentBorder est encore pris par l'ancien design. */
  accentBorderActive: "rgba(163, 253, 1, 0.45)",
  accentBorderStrong: "rgba(163, 253, 1, 0.6)",
  accentDim: "#7D9E3C",

  // Erreurs et actions destructives
  danger: "#FF8F8F",
  dangerSoft: "rgba(255, 143, 143, 0.12)",
  dangerBorder: "rgba(255, 143, 143, 0.5)",

  // Voiles
  scrim: "rgba(8, 7, 32, 0.72)",
  scrimDial: "rgba(13, 13, 54, 0.92)",

  /** Sous les barres du bas quand le téléphone ne sait pas flouter (avant Android 12). */
  barFallback: "rgba(29, 22, 71, 0.94)",
};

/**
 * Une famille par graisse, chargée dans App.tsx. Ne pas ajouter de fontWeight à côté :
 * Android remplacerait la police par celle du système.
 */
export const FONTS = {
  regular: "HankenGrotesk_400Regular",
  medium: "HankenGrotesk_500Medium",
  semiBold: "HankenGrotesk_600SemiBold",
  bold: "HankenGrotesk_700Bold",
} as const;

function textStyle(
  fontFamily: string,
  fontSize: number,
  { lineHeight = 1.2, letterSpacing = 0 } = {},
): TextStyle {
  return { fontFamily, fontSize, lineHeight: fontSize * lineHeight, letterSpacing };
}

/** Styles de texte du design system. La couleur se choisit à l'usage. */
export const TYPOGRAPHY = {
  // Titres
  greeting: textStyle(FONTS.bold, 28, { letterSpacing: -0.4 }),
  pageTitle: textStyle(FONTS.bold, 25, { letterSpacing: -0.4 }),
  heroTitle: textStyle(FONTS.semiBold, 21),
  sheetTitle: textStyle(FONTS.semiBold, 20),
  screenTitle: textStyle(FONTS.semiBold, 18),
  sectionTitle: textStyle(FONTS.semiBold, 16),
  groupTitle: textStyle(FONTS.semiBold, 15),

  // Textes
  body: textStyle(FONTS.regular, 15, { lineHeight: 1.45 }),
  rowLabel: textStyle(FONTS.medium, 15),
  label: textStyle(FONTS.regular, 14),
  actionLabel: textStyle(FONTS.semiBold, 14),
  caption: textStyle(FONTS.regular, 13),
  tab: textStyle(FONTS.medium, 11),

  // Chiffres
  timer: textStyle(FONTS.semiBold, 52, { letterSpacing: -1.5 }),
  stat: textStyle(FONTS.semiBold, 28, { letterSpacing: -0.5 }),
  valueLg: textStyle(FONTS.semiBold, 26),
  value: textStyle(FONTS.semiBold, 22),
  valueSm: textStyle(FONTS.semiBold, 20),
};

/** À ajouter aux chiffres qui changent en direct, pour qu'ils ne bougent pas. */
export const TABULAR_NUMS: TextStyle = { fontVariant: ["tabular-nums"] };

/** Le chiffre est la valeur en pixels, comme dans la maquette : SPACING.s22 = space-22. */
export const SPACING = {
  s4: 4,
  s8: 8,
  s10: 10,
  s12: 12,
  s14: 14,
  s16: 16,
  s22: 22,
  s26: 26,
  s34: 34,
} as const;

export const RADIUS = {
  bar: 4,
  thumb: 12,
  fieldSm: 14,
  field: 16,
  card: 18,
  sheet: 28,
  pill: 999,
} as const;

export const SIZES = {
  touch: 44,
  buttonBar: 46,
  buttonSheet: 48,
  stepper: 50,
  field: 52,
  bar: 60,
  thumb: 48,
  ring: 196,
} as const;

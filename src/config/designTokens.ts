export const designTokens = {
  colors: {
    primaryAccent: "#B48AC4",
    primaryAccentLight: "#CFA9DC",
    deepPlum: "#35202F",
    champagneGold: "#C9A96E",
    backgroundIvory: "#FBF8F4",
    backgroundLavender: "#F4EEF7",
    surfaceWhite: "#FFFFFF",
    textDark: "#2B2530",
    borderSubtle: "rgba(53, 32, 47, 0.08)",
  },
  typography: {
    headingFont: "Montserrat (Light 200–300, SemiBold 600 for emphasis)",
    wordmarkFont: "Cormorant Garamond Italic",
    bodyFont: "Montserrat (Regular 400, 16–17px, line-height 1.75)",
    heroScale: "clamp(2.75rem, 7vw, 6.5rem)",
    sectionHeadingScale: "clamp(2rem, 3.8vw, 3.25rem)",
    eyebrow: "11px uppercase, tracking 0.3em, #B48AC4",
  },
  radii: {
    card: "22px",
    button: "9999px (48px tall pill)",
    archPortrait: "9999px 9999px 16px 16px",
    mapCard: "24px",
  },
  spacing: {
    sectionDesktop: "120px",
    sectionMobile: "72px",
    grid: "12-column",
  },
} as const;

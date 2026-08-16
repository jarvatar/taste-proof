export const colors = {
  paper: "#FFF4E7", paperBright: "#FFFDF9", paperDeep: "#F8DFC2", ink: "#3C241A", inkSoft: "#766154", line: "#EBCFAE", saffron: "#E97732", saffronDeep: "#B84927", celadon: "#F6C879", forest: "#6E3D28", mint: "#FFF0DE", success: "#8A5637", white: "#FFFFFF", coral: "#D95436", coralSoft: "#FFF0E7", plum: "#4A2A1E", plumSoft: "#FBE9DE", lilac: "#C47A27", cloud: "#FFF8F0"
} as const;

/** Friendly rounded mobile type system: Nunito display and UI styles with a system rounded fallback until font loading completes. */
export const typography = { display: "Nunito_800ExtraBold", heading: "Nunito_700Bold", body: "Nunito_400Regular", bodyMedium: "Nunito_600SemiBold", label: "Nunito_600SemiBold", fallback: "System" } as const;

export const typeScale = {
  display: { fontSize: 30, lineHeight: 36, letterSpacing: -0.45, fontFamily: typography.display },
  screenTitle: { fontSize: 24, lineHeight: 29, letterSpacing: -0.3, fontFamily: typography.heading },
  sectionTitle: { fontSize: 20, lineHeight: 25, letterSpacing: -0.2, fontFamily: typography.heading },
  body: { fontSize: 16, lineHeight: 23, fontFamily: typography.body },
  caption: { fontSize: 14, lineHeight: 20, fontFamily: typography.body },
  captionMedium: { fontSize: 14, lineHeight: 20, fontFamily: typography.bodyMedium },
  badge: { fontSize: 12, lineHeight: 15, fontFamily: typography.label }
} as const;

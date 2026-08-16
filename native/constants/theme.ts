export const colors = {
  paper: "#F7F1E6", paperBright: "#FFFDF8", paperDeep: "#E9DEC9", ink: "#1F2923", inkSoft: "#596258", line: "#D8CFBD", saffron: "#E87127", saffronDeep: "#C55316", celadon: "#B8CDBD", forest: "#315447", mint: "#DEEBDF", success: "#2F7A59", white: "#FFFFFF", coral: "#FB6F4D", coralSoft: "#FFF0EA", plum: "#342248", plumSoft: "#F4EDFA", lilac: "#A65BDA", cloud: "#FCF8FD"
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

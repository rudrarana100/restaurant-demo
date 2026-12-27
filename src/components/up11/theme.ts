import { defineTheme } from "@astryxdesign/core/theme";

/* Astryx supplies behaviour here (focus, keyboard, dialogs); this theme takes away its looks.
   After changing it, run: npx astryx theme build src/components/up11/theme.ts
   which writes the up11.js and up11.css beside it that the site loads. */
export const up11Theme = defineTheme({
  name: "up11",
  tokens: {
    "--color-background-body": "var(--paper)",
    "--color-background-surface": "var(--paper)",
    "--color-background-card": "var(--paper)",
    "--color-background-popover": "var(--paper)",
    "--color-text-primary": "currentColor",
    "--color-text-secondary": "currentColor",
    "--color-accent": "var(--red)",
    "--color-border": "currentColor",
    "--font-family-body": "var(--font-body)",
    "--font-family-heading": "var(--font-display)",
  },
  components: {
    button: {
      base: {
        height: "3.25rem",
        paddingInline: "var(--space-lg)",
        borderRadius: "var(--radius)",
        borderWidth: "0",
        justifyContent: "flex-start",
        fontFamily: "var(--font-body)",
        fontSize: "var(--text-md)",
        fontWeight: "500",
        lineHeight: "1.2",
        textAlign: "start",
      },
      "variant:primary": { backgroundColor: "var(--call)", color: "var(--call-ink)" },
      "variant:secondary": {
        backgroundColor: "transparent",
        color: "currentColor",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "currentColor",
      },
      "variant:ghost": {
        paddingInline: "0",
        backgroundColor: "transparent",
        color: "currentColor",
        textDecorationLine: "underline",
        textDecorationThickness: "1px",
        textUnderlineOffset: "0.25em",
      },
    },
    "top-nav": {
      base: { height: "auto", padding: "0", backgroundColor: "transparent", borderWidth: "0", boxShadow: "none" },
    },
    "top-nav-item": {
      base: {
        height: "2.75rem",
        paddingInline: "0",
        borderRadius: "0",
        backgroundColor: "transparent",
        color: "inherit",
        fontFamily: "var(--font-body)",
        fontSize: "var(--text-md)",
        fontWeight: "500",
      },
    },
  },
});

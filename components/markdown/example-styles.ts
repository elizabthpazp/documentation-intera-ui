import type { ComponentProps } from "react";
import FocusDial from "./examples/focus-dial";
import InkDuos from "./examples/ink-duos";
import MeridianBoard from "./examples/meridian-board";
import PennySplit from "./examples/penny-split";
import PressPrint from "./examples/press-print";
import PrintWorkshop from "./examples/print-workshop";
import ProofDeck from "./examples/proof-deck";
import SeatAtlas from "./examples/seat-atlas";
import ShadowBench from "./examples/shadow-bench";

export const examples = {
  "seat-atlas": SeatAtlas,
  "penny-split": PennySplit,
  "focus-dial": FocusDial,
  "meridian-board": MeridianBoard,
  "shadow-bench": ShadowBench,
  "press-print": PressPrint,
  "proof-deck": ProofDeck,
  "ink-duos": InkDuos,
  "print-workshop": PrintWorkshop,
};

export type ExampleName = keyof typeof examples;
type ExampleProps = { [K in ExampleName]: ComponentProps<(typeof examples)[K]> };

export const fonts = {
  Sans: "system-ui, sans-serif",
  Serif: "Georgia, serif",
  Mono: "Consolas, 'Courier New', monospace",
  Rounded: "'Trebuchet MS', sans-serif",
};

export const palettes = [
  { es: "Índigo", en: "Indigo", light: "#4945bf", dark: "#b4b1ff" },
  { es: "Mar", en: "Ocean", light: "#006c75", dark: "#63e2dd" },
  { es: "Bosque", en: "Forest", light: "#21693f", dark: "#86dfaa" },
  { es: "Ámbar", en: "Amber", light: "#994506", dark: "#ffba71" },
  { es: "Frambuesa", en: "Berry", light: "#a1295a", dark: "#ff96c5" },
];

export const defaults = {
  "seat-atlas": { palette: 4, title: ["Elige tus butacas", "Choose your seats"] },
  "penny-split": { palette: 2, title: ["Dividir la cuenta", "Split the bill"] },
  "focus-dial": { palette: 1, title: ["Tiempo de enfoque", "Focus time"] },
  "meridian-board": { palette: 0, title: ["Una hora, varias ciudades", "One time, several cities"] },
  "shadow-bench": { palette: 0, title: ["Editor de sombras", "Shadow editor"] },
  "press-print": { palette: 0, title: ["Intera Estampas", "Intera Prints"] },
  "proof-deck": { palette: 3, title: ["Matriz", "Printing plate"] },
  "ink-duos": { palette: 4, title: ["Dúo de tintas", "Ink pair"] },
  "print-workshop": { palette: 0, title: ["Intera Estampas", "Intera Prints"] },
} satisfies Record<ExampleName, { palette: number; title: string[] }>;

export type Settings = {
  mode: "auto" | "light" | "dark";
  font: keyof typeof fonts;
  palette: number;
  accent?: string;
  background?: string;
  foreground?: string;
  radius: number;
  size: number;
  elevation: boolean;
  title: string;
};

export function initialSettings(name: ExampleName): Settings {
  return {
    mode: "auto", font: "Sans", palette: defaults[name].palette,
    radius: 18, size: 16, elevation: false, title: "",
  };
}

function channels(hex: string) {
  return [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16));
}

function mixColors(accent: string, surface: string, ratio: number) {
  const base = channels(surface);
  const values = channels(accent).map((value, i) => Math.round(value * ratio + base[i] * (1 - ratio)));
  return "#" + values.map(value => value.toString(16).padStart(2, "0")).join("");
}

function contrastText(hex: string) {
  const [r, g, b] = channels(hex).map(value => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#ffffff";
}

export function exampleProps(name: ExampleName, settings: Settings, dark: boolean, en: boolean) {
  const { palette, radius, size, font, elevation, title } = settings;
  const primary = settings.accent ?? palettes[palette][dark ? "dark" : "light"];
  const text = settings.foreground ?? (dark ? "#f7f7fa" : "#1a1925");
  const surface = dark ? "#17171d" : "#ffffff";
  const line = dark ? "#ffffff38" : "#15152c33";
  const panel = settings.background ?? mixColors(primary, surface, 0.08);
  const theme = {
    backgroundColor: panel, text, primary, fontFamily: fonts[font], fontSize: size,
    borderRadius: radius, colorScheme: dark ? "dark" : "light",
    shadow: elevation ? "0 8px 24px #0002" : "none",
    overflowWrap: "anywhere",
  } as const;
  const heading = { fontSize: "1.5em", fontWeight: 650, lineHeight: 1.25 };
  const button = { borderRadius: Math.round(radius / 2), color: contrastText(primary), backgroundColor: primary };
  const field = { color: contrastText(surface), backgroundColor: surface, borderColor: line, borderRadius: button.borderRadius };
  const caption = { fontSize: "0.83em" };
  const headingText = title.trim() || defaults[name].title[en ? 1 : 0];

  const deck = {
    theme: { ...theme, padding: 16 },
    label: name === "proof-deck" ? headingText : en ? "Printing plate" : "Matriz",
    labels: en ? { previous: "Previous plate", next: "Next plate", favorites: "Favorites", bookmark: "Bookmark" } : undefined,
    styles: {
      heading, count: caption, preview: { borderRadius: button.borderRadius },
      favoriteButton: { color: settings.accent ?? palettes[palette].light }, saved: { ...button, borderRadius: "50%" },
      caption: { color: primary }, favorite: button,
    },
  };
  const inks = {
    theme: { ...theme, padding: 16 },
    label: name === "ink-duos" ? headingText : en ? "Ink pair" : "Dúo de tintas",
    labels: en ? { copy: "Copy CSS", copied: "CSS copied", manual: "Select and copy the variables" } : undefined,
    styles: {
      heading: { ...heading, float: "left" as const, width: "100%" },
      options: { clear: "both" as const, gap: 14 },
      swatch: { borderRadius: button.borderRadius }, name: caption, colors: caption,
      copyButton: { ...button, borderColor: primary, ...caption },
      code: { ...field, ...caption },
    },
  };
  const press = {
    theme: { ...theme, padding: 16 },
    labels: en ? { download: "Download PNG", register: "Registration", offset: "Ink registration", error: "Could not export the print. Try again." } : undefined,
    posterStyle: {
      brand: headingText, editionLabel: en ? "Proof" : "Prueba",
      brandFont: `bold 14px ${fonts[font]}`, titleFont: `italic 52px ${fonts[font]}`,
    },
    styles: {
      poster: { borderRadius: button.borderRadius }, downloadButton: button,
      slider: { minWidth: 56 }, value: { width: "auto" },
    },
  };

  const config = {
    "seat-atlas": {
      theme,
      labels: {
        heading: headingText,
        ...(en && { stage: "Stage", occupied: "× Occupied", confirmed: "Confirmed", selection: "Selected", empty: "No seats", confirm: "Confirm selection" }),
      },
      styles: {
        heading, stage: caption, legend: caption, seat: { borderColor: line },
        availableSeat: { backgroundColor: surface, color: field.color }, selectedSeat: button,
        occupiedSeat: { opacity: 0.65, backgroundColor: line },
        confirmButton: button, confirmed: { opacity: 0.85 },
      },
    },
    "penny-split": {
      theme: { ...theme, borderColor: primary },
      locale: en ? "en-IE" : "es-ES",
      labels: {
        heading: headingText,
        ...(en && { amount: "Amount", people: "People", increase: "Add person", decrease: "Remove person", tip: "Tip", total: "Total", error: "Enter a valid amount." }),
      },
      styles: {
        heading, amount: { ...field, fontSize: "1.3em" },
        people: { flexWrap: "wrap", gap: 8 },
        tip: field, selectedTip: button, total: { color: primary, fontSize: "1.2em" },
      },
    },
    "shadow-bench": {
      theme,
      labels: {
        heading: headingText,
        ...(en && { preview: "Preview", horizontal: "Horizontal", vertical: "Vertical", blur: "Blur", code: "CSS to copy" }),
      },
      color: primary,
      styles: {
        heading, controls: { backgroundColor: panel },
        control: { gridTemplateColumns: "auto minmax(48px, 1fr) 3em", ...caption },
        slider: { minWidth: 0 }, preview: { borderRadius: radius },
        code: { ...caption, backgroundColor: text, color: contrastText(text) },
      },
    },
    "focus-dial": {
      theme: { ...theme, track: line },
      labels: {
        heading: headingText,
        ...(en && { ready: "Ready to start", running: "In progress", paused: "Paused", complete: "Session complete", start: "Start", pause: "Pause", resume: "Resume", reset: "Reset" }),
      },
      styles: {
        heading, timer: { fontSize: "2em", fontVariantNumeric: "tabular-nums" },
        toggleButton: button, resetButton: { ...field, borderColor: line },
      },
    },
    "meridian-board": {
      theme: { ...theme, track: dark ? "#61617e" : "#85859e" },
      locale: en ? "en-GB" : "es-ES",
      labels: { heading: headingText, ...(en && { date: "UTC date", time: "UTC time", error: "Enter a date and time." }) },
      styles: {
        heading, row: { borderColor: line }, input: { ...field, minWidth: 0, width: "100%" },
        label: { minWidth: 0, ...caption }, time: { color: primary, fontSize: "1.3em" },
        date: { color: text, ...caption },
      },
    },
    "press-print": press,
    "ink-duos": inks,
    "proof-deck": deck,
    "print-workshop": { deck, inks, press },
  } satisfies ExampleProps;
  return config[name];
}

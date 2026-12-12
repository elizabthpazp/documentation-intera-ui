"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Check, Monitor, Moon, RotateCcw, SlidersHorizontal, Sun } from "lucide-react";
import { useLanguage } from "../contexts/language-provider";
import Copy from "./copy";
import {
  defaults, exampleProps, examples, fonts, initialSettings, palettes,
  type ExampleName, type Settings,
} from "./example-styles";

const field = "block w-full min-w-0 rounded-md border bg-background px-2 py-1.5 text-sm text-foreground";
const label = "grid min-w-0 gap-1.5 text-xs font-medium text-muted-foreground";

function configuredSource(source: string, props: object) {
  const settings = JSON.stringify(props, null, 2).replace(/^  +"(\w+)":/gm, line => line.replaceAll('"', ""));
  return `${source.replace("export default function Example", "function Example").trimEnd()}

const settings = ${settings} as const;

export default function Demo() {
  return <Example {...settings} />;
}
`;
}

export function ExamplePlayground({ name, source }: { name: ExampleName; source: string }) {
  const { lang } = useLanguage();
  const { resolvedTheme } = useTheme();
  const en = lang === "en";
  const [settings, setSettings] = useState(() => initialSettings(name));
  const change = (values: Partial<Settings>) => setSettings(current => ({ ...current, ...values }));
  const dark = (settings.mode === "auto" ? resolvedTheme : settings.mode) === "dark";
  const Example = examples[name];
  const props = exampleProps(name, settings, dark, en);
  const modes = [
    { mode: "auto", Icon: Monitor, text: en ? "Site" : "Sitio" },
    { mode: "light", Icon: Sun, text: en ? "Light" : "Claro" },
    { mode: "dark", Icon: Moon, text: en ? "Dark" : "Oscuro" },
  ] as const;
  const poster = name === "press-print" || name === "print-workshop";

  return (
    <div className="not-prose overflow-hidden rounded-xl border bg-card text-card-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <SlidersHorizontal size={16} aria-hidden />
          {en ? "Customize" : "Personalizar"}
        </div>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={en ? "Preview theme" : "Tema de la demo"} className="flex rounded-lg bg-muted p-1">
            {modes.map(({ mode, Icon, text }) => (
              <button
                key={mode}
                type="button"
                aria-pressed={settings.mode === mode}
                onClick={() => change({ mode })}
                className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm"
              >
                <Icon size={14} aria-hidden />{text}
              </button>
            ))}
          </div>
          <button
            type="button"
            title={en ? "Reset styles" : "Restablecer estilos"}
            aria-label={en ? "Reset styles" : "Restablecer estilos"}
            onClick={() => setSettings(initialSettings(name))}
            className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
      <div className="grid gap-4 px-4 py-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr))]">
        <label className={label}>
          {en ? "Typeface" : "Tipografía"}
          <select className={field} value={settings.font} onChange={event => change({ font: event.target.value as Settings["font"] })}>
            {Object.entries(fonts).map(([key, family]) => (
              <option key={key} value={key} style={{ fontFamily: family }}>{key}</option>
            ))}
          </select>
        </label>
        <fieldset className="min-w-0">
          <legend className="text-xs font-medium text-muted-foreground">{en ? "Accent" : "Acento"}</legend>
          <div className="mt-1.5 flex items-center gap-1">
            {palettes.map((palette, index) => (
              <button
                key={palette.light}
                type="button"
                aria-label={palette[lang]}
                title={palette[lang]}
                aria-pressed={settings.palette === index}
                onClick={() => change({ palette: index })}
                className="grid size-8 place-items-center rounded-full border-2 border-card aria-pressed:ring-1 aria-pressed:ring-foreground"
                style={{ backgroundColor: palette[dark ? "dark" : "light"] }}
              >
                {settings.palette === index && <Check size={16} color={dark ? "#17171d" : "white"} />}
              </button>
            ))}
          </div>
        </fieldset>
        <label className={label}>
          <span className="flex justify-between gap-2">
            {en ? "Corner radius" : "Radio de esquina"}
            <span className="tabular-nums">{settings.radius} px</span>
          </span>
          <input className="h-8 w-full accent-current" type="range" min="0" max="32"
            value={settings.radius} onChange={event => change({ radius: event.target.valueAsNumber })} />
        </label>
      </div>
      <details className="border-b px-4 pb-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
          {en ? "Text, size and shadow" : "Texto, tamaño y sombra"}
        </summary>
        <div className="mt-3 flex flex-wrap items-end gap-4">
          <label className={label + " flex-1 basis-44"}>
            {poster ? (en ? "Print brand" : "Marca del cartel") : (en ? "Heading" : "Título")}
            <input className={field} value={settings.title} maxLength={poster ? 22 : 48}
              placeholder={defaults[name].title[en ? 1 : 0]} onChange={event => change({ title: event.target.value })} />
          </label>
          <label className={label}>
            {en ? "Font size" : "Tamaño"}
            <select className={field} value={settings.size} onChange={event => change({ size: Number(event.target.value) })}>
              {[14, 16, 18, 20].map(size => <option key={size} value={size}>{size} px</option>)}
            </select>
          </label>
          <label className="flex h-9 items-center gap-2">
            <input type="checkbox" className="size-4 accent-current" checked={settings.elevation}
              onChange={event => change({ elevation: event.target.checked })} />
            {en ? "Shadow" : "Sombra"}
          </label>
        </div>
      </details>
      <div className="p-3 sm:p-6">
        <Example {...props} />
      </div>
      <div className="flex justify-end border-t bg-muted/30 px-4 py-3">
        <Copy content={configuredSource(source, props)} label={en ? "Copy styled TSX" : "Copiar TSX personalizado"} />
      </div>
    </div>
  );
}

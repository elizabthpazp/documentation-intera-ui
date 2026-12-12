import { readFile } from "node:fs/promises";
import path from "node:path";
import InkDuosExample from "./examples/ink-duos";
import PressPrintExample from "./examples/press-print";
import SeatAtlasExample from "./examples/seat-atlas";
import PennySplitExample from "./examples/penny-split";
import ShadowBenchExample from "./examples/shadow-bench";
import FocusDialExample from "./examples/focus-dial";
import MeridianBoardExample from "./examples/meridian-board";
import PrintWorkshop from "./examples/print-workshop";
import ProofDeckExample from "./examples/proof-deck";

const examples = {
  "ink-duos": InkDuosExample,
  "press-print": PressPrintExample,
  "seat-atlas": SeatAtlasExample,
  "penny-split": PennySplitExample,
  "shadow-bench": ShadowBenchExample,
  "focus-dial": FocusDialExample,
  "meridian-board": MeridianBoardExample,
  "print-workshop": PrintWorkshop,
  "proof-deck": ProofDeckExample,
};

export type ComponentExampleProps = { name: keyof typeof examples };

export function ComponentExample({ name }: ComponentExampleProps) {
  const Example = examples[name];
  return (
    <div className="not-prose rounded-lg border bg-card p-4 text-card-foreground sm:p-6">
      <Example />
    </div>
  );
}

export function readComponentExample(name: keyof typeof examples) {
  if (!Object.hasOwn(examples, name)) throw new Error("Unknown component example");
  return readFile(path.join(process.cwd(), "components/markdown/examples", name + ".tsx"), "utf8");
}

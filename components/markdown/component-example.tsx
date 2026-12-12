import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { ExamplePlayground } from "./example-playground";
import type { ExampleName } from "./example-styles";

export type ComponentExampleProps = { name: ExampleName };

export async function ComponentExample({ name }: ComponentExampleProps) {
  return <ExamplePlayground key={name} name={name} source={await readComponentExample(name)} />;
}

export const readComponentExample = cache((name: ExampleName) => {
  if (!/^[a-z-]+$/.test(name)) throw new Error("Invalid component name");
  return readFile(path.join(process.cwd(), "components/markdown/examples", name + ".tsx"), "utf8");
});

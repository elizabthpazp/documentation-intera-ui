"use client";

import { PennySplit } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

export default function Example(props: Partial<React.ComponentProps<typeof PennySplit>>) {
  return <PennySplit {...props} headingAs="h3" initialAmount={10} currency="EUR" />;
}

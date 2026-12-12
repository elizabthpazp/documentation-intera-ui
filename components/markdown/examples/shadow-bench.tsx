"use client";

import { ShadowBench } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

export default function Example(props: Partial<React.ComponentProps<typeof ShadowBench>>) {
  return <ShadowBench {...props} headingAs="h3" />;
}

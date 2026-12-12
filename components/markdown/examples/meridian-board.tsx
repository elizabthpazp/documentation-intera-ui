"use client";

import { MeridianBoard } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

export default function Example(props: Partial<React.ComponentProps<typeof MeridianBoard>>) {
  return <MeridianBoard {...props} headingAs="h3" initialDate="2026-01-15" />;
}

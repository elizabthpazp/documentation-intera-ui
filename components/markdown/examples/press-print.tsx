"use client";

import { PressPrint } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

export default function Example(props: Partial<React.ComponentProps<typeof PressPrint>>) {
  return <PressPrint {...props} />;
}

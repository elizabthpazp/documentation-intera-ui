"use client";

import { InkDuos } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

const options = [
  { id: "coral", label: "Cobalto / coral", ink: "#243d9b", overprint: "#ed7156" },
  { id: "ocre", label: "Bosque / ocre", ink: "#18594e", overprint: "#d89a39" },
];

export default function Example(props: Partial<React.ComponentProps<typeof InkDuos>>) {
  return <InkDuos {...props} options={options} />;
}

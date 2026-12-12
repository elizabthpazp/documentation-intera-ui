"use client";

import { ProofDeck } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

function proof(id: string, label: string, mark: string) {
  return {
    id,
    label,
    preview: <div className="p-6 text-center text-5xl text-black">{mark}</div>,
  };
}

const items = [
  proof("orbit", "Órbita", "◎"),
  proof("fold", "Pliegue", "⋈"),
  proof("wave", "Marea", "≈"),
];

export default function Example(props: Partial<React.ComponentProps<typeof ProofDeck>>) {
  return <ProofDeck {...props} items={items} />;
}

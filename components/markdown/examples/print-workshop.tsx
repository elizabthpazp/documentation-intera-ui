"use client";

import { useState } from "react";
import { InkDuos, PressPrint, ProofDeck } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

const plates = [
  { id: "orbit", label: "Órbita", mark: "◎", edition: "01" },
  { id: "fold", label: "Pliegue", mark: "⋈", edition: "02" },
  { id: "wave", label: "Marea", mark: "≈", edition: "03" },
] as const;

const duos = [
  { id: "coral", label: "Cobalto / coral", ink: "#243d9b", overprint: "#ed7156" },
  { id: "ocre", label: "Bosque / ocre", ink: "#18594e", overprint: "#d89a39" },
  { id: "rosa", label: "Ciruela / rosa", ink: "#55345f", overprint: "#e0859b" },
];

export default function PrintWorkshop() {
  const [plateId, setPlateId] = useState<string>(plates[0].id);
  const [duoId, setDuoId] = useState(duos[0].id);
  const plate = plates.find(item => item.id === plateId) ?? plates[0];
  const duo = duos.find(item => item.id === duoId) ?? duos[0];

  const proofs = plates.map(({ id, label, mark }) => ({
    id,
    label,
    preview: (
      <div
        aria-hidden="true"
        className="py-4 text-center text-6xl"
        style={{ color: duo.ink, textShadow: `3px 2px ${duo.overprint}` }}
      >
        {mark}
      </div>
    ),
  }));

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <ProofDeck items={proofs} value={plate.id} onChange={setPlateId} />
        <InkDuos options={duos} value={duo.id} onChange={setDuoId} />
      </div>
      <PressPrint
        title={plate.label}
        form={plate.id}
        edition={plate.edition}
        ink={duo.ink}
        overprint={duo.overprint}
      />
    </div>
  );
}

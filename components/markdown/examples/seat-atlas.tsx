"use client";

import { useState } from "react";
import { SeatAtlas } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

export default function Example(props: Partial<React.ComponentProps<typeof SeatAtlas>>) {
  const [confirmed, setConfirmed] = useState<string[]>([]);

  return (
    <>
      <SeatAtlas
        {...props}
        headingAs="h3"
        rows={["A", "B"]}
        seatsPerRow={4}
        occupied={["A2", "B3"]}
        onConfirm={setConfirmed}
      />
      <p aria-live="polite" className="mt-3 font-mono text-sm">
        onConfirm · {JSON.stringify(confirmed)}
      </p>
    </>
  );
}

"use client";

import { useState } from "react";
import { FocusDial } from "@elizabthpazp/intera-ui";
import "@elizabthpazp/intera-ui/dist/globals.css";

export default function Example(props: Partial<React.ComponentProps<typeof FocusDial>>) {
  const [completed, setCompleted] = useState(0);

  return (
    <>
      <FocusDial
        {...props}
        headingAs="h3"
        minutes={0.1}
        onComplete={() => setCompleted(count => count + 1)}
      />
      <p role="status" className="mt-3 text-sm">
        {props.labels?.complete ?? "Sesiones completadas"} · {completed}
      </p>
    </>
  );
}

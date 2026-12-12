"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { useLanguage } from "../contexts/language-provider";

export default function Copy({ content }: { content: string }) {
  const [isCopied, setIsCopied] = useState(false);
  const { lang } = useLanguage();

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  }

  return (
    <Button
      variant="secondary"
      aria-label={lang === "es" ? "Copiar código" : "Copy code"}
      className="border"
      size="xs"
      onClick={handleCopy}
    >
      {isCopied ? (
        <CheckIcon className="w-3 h-3" />
      ) : (
        <CopyIcon className="w-3 h-3" />
      )}
    </Button>
  );
}

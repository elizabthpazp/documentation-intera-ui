"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { useLanguage } from "../contexts/language-provider";

export default function Copy({ content, label }: { content: string; label?: string }) {
  const [copied, setCopied] = useState("");
  const isCopied = copied === content;
  const { lang } = useLanguage();

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setCopied(content);

    setTimeout(() => {
      setCopied("");
    }, 2000);
  }

  return (
    <Button
      variant="secondary"
      aria-label={label ?? (lang === "es" ? "Copiar código" : "Copy code")}
      className="gap-2 border"
      size={label ? "sm" : "xs"}
      onClick={handleCopy}
    >
      {isCopied ? (
        <CheckIcon aria-hidden className="w-3 h-3" />
      ) : (
        <CopyIcon aria-hidden className="w-3 h-3" />
      )}
      {label && <span aria-live="polite">{isCopied ? (lang === "es" ? "Copiado" : "Copied") : label}</span>}
    </Button>
  );
}

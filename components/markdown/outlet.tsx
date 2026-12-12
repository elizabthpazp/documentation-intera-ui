import { BaseMdxFrontmatter, getAllChilds } from "@/lib/markdown";
import Link from "next/link";
import { cookies, headers } from "next/headers";
import { SlidersHorizontal } from "lucide-react";

export default async function Outlet({ path }: { path: string }) {
  if (!path) throw new Error("path not provided");
  let lang = "es";
  try {
    const h = await headers();
    const xLocale = h.get("x-locale");
    if (xLocale === "en" || xLocale === "es") lang = xLocale;
    else {
      const c = await cookies();
      lang = c.get("lang")?.value === "en" ? "en" : "es";
    }
  } catch {}
  const output = await getAllChilds(path, lang);

  return (
    <div className="grid md:grid-cols-2 gap-5">
      {output.map((child) => (
        <ChildCard {...child} lang={lang} key={child.title} />
      ))}
    </div>
  );
}

type ChildCardProps = BaseMdxFrontmatter & { href: string; lang: string };

function ChildCard({ description, href, title, customizable, lang }: ChildCardProps) {
  return (
    <Link
      href={href}
      className="border rounded-md p-4 no-underline flex flex-col gap-0.5"
    >
      <h4 className="!my-0">{title}</h4>
      <p className="text-sm text-muted-foreground !my-0">{description}</p>
      {customizable && (
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-xs font-medium">
          <SlidersHorizontal size={14} aria-hidden />
          {lang === "es" ? "Personalizar en vivo" : "Customize live"}
        </span>
      )}
    </Link>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { CaseFile } from "@/lib/cases";

/**
 * Case file card for the archive (/cases). A kraft folder with its tab and a
 * typed sheet inside. TradeWise sits on ledger paper; an open investigation
 * carries its status stamp and a paper clip instead of a closed seal.
 */
export function CaseFileCard({ c, index = 0 }: { c: CaseFile; index?: number }) {
  const open = c.status === "Investigation in Progress";
  const ledger = c.slug === "tradewise";
  const tilt = [-0.6, 0.5, -0.3, 0.6, -0.4][index % 5];

  return (
    <Link
      to="/cases/$slug"
      params={{ slug: c.slug }}
      className="cf-card group"
      style={{ ["--tilt" as string]: `${tilt}deg` }}
      aria-label={`Open case file ${c.no}: ${c.title}`}
    >
      <span className="cf-card__tab type-typewriter" aria-hidden>
        No. {c.no}
      </span>
      <span className="cf-card__folder" aria-hidden />
      <article className={`cf-card__sheet ${ledger ? "cf-card__sheet--ledger" : ""} ${open ? "cf-card__sheet--open" : ""}`}>
        {open && <span className="cf-card__clip" aria-hidden />}
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="type-typewriter text-[10px] uppercase tracking-[0.3em] text-ink-soft">Case file No. {c.no}</p>
            <p className={`type-typewriter mt-2 text-[10px] uppercase tracking-[0.22em] ${ledger ? "text-olive" : "text-cognac"}`}>
              {c.kicker}
            </p>
          </div>
          <span className={`cf-card__stamp type-typewriter ${open ? "cf-card__stamp--open" : ""}`}>{c.status}</span>
        </header>

        <h2 className="type-serif mt-5 text-[1.75rem] leading-[1.1] tracking-tight text-ink transition-colors group-hover:text-wax md:text-3xl">
          {c.title}
        </h2>
        {c.brief && <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-soft">{c.brief}</p>}

        <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5" aria-label="Tags">
          {c.tags.slice(0, 4).map((t) => (
            <li key={t} className="type-typewriter text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              #{t.replace(/\s+/g, "")}
            </li>
          ))}
        </ul>

        <footer className="mt-7 flex items-center justify-between border-t border-dashed border-ink/25 pt-4">
          <span className="type-typewriter text-[10px] uppercase tracking-[0.3em] text-ink">
            {open ? "View the open file" : "Open the file"}
          </span>
          <ArrowRight className="h-4 w-4 text-wax transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </footer>
      </article>
    </Link>
  );
}

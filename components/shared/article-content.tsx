import Link from "next/link";
import type { ReactNode } from "react";

const renderInline = (text: string): ReactNode[] => {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-[#E8E4DC]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[13px] text-[--gold]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={idx}
            href={href}
            className="font-medium text-[--gold] underline decoration-[--gold]/40 underline-offset-4 transition-colors hover:decoration-[--gold]"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[--gold] underline decoration-[--gold]/40 underline-offset-4 transition-colors hover:decoration-[--gold]"
        >
          {label}
        </a>
      );
    }
    return part;
  });
};

const parseTableRow = (line: string): string[] =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());

const isSeparatorRow = (line: string): boolean =>
  /^\|?[\s:-]+(\|[\s:-]+)+\|?$/.test(line.trim());

interface ArticleContentProps {
  readonly content: string;
}

export const ArticleContent = ({ content }: ArticleContentProps) => {
  const lines = content.trim().split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line === "---") {
      blocks.push(
        <hr key={`hr-${i}`} className="my-10 border-white/[0.08]" />,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="mt-12 mb-4 font-heading text-2xl font-semibold tracking-tight text-white md:text-3xl"
        >
          {renderInline(line.slice(3).trim())}
        </h2>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-8 mb-3 font-heading text-lg font-semibold text-white md:text-xl"
        >
          {renderInline(line.slice(4).trim())}
        </h3>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`q-${i}`}
          className="my-6 rounded-r-xl border-l-2 border-[--gold] bg-[#0D1527] px-5 py-4 text-sm leading-relaxed text-[--text-secondary] md:text-base"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>,
      );
      continue;
    }

    if (
      line.startsWith("|") &&
      i + 1 < lines.length &&
      isSeparatorRow(lines[i + 1])
    ) {
      const headers = parseTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseTableRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-6 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0D1527]"
        >
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b border-white/[0.08] text-xs uppercase tracking-wider text-[--gold]">
              <tr>
                {headers.map((header, idx) => (
                  <th key={idx} className="px-4 py-3 font-semibold">
                    {renderInline(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[--text-secondary]">
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 align-top leading-relaxed ${
                        cIdx === 0 ? "font-medium text-white" : ""
                      }`}
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-4 space-y-2.5 pl-1 text-sm leading-relaxed text-[--text-secondary] md:text-base"
        >
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[--gold]" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="my-4 space-y-2.5 text-sm leading-relaxed text-[--text-secondary] md:text-base"
        >
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[--gold]/30 bg-[--gold]/10 font-mono text-[11px] font-semibold text-[--gold]">
                {idx + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    const paragraphLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      lines[i].trim() !== "---" &&
      !lines[i].trim().startsWith("## ") &&
      !lines[i].trim().startsWith("### ") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paragraphLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p
        key={`p-${i}`}
        className="my-4 text-sm leading-[1.75] text-[--text-secondary] md:text-base"
      >
        {renderInline(paragraphLines.join(" "))}
      </p>,
    );
  }

  return <article className="max-w-none">{blocks}</article>;
};

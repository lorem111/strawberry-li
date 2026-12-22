import React from "react";
import Link from "next/link";

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

/**
 * Parses inline markdown tokens safely without raw HTML injection:
 * inline code (`...`), links ([label](url)), bold+italic (***...***),
 * bold (**...**), italic (*...*), and strikethrough (~~...~~).
 */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let remaining = text;
  let idx = 0;

  const tokenRegex =
    /(`[^`]+`|\[[^\]]+\]\([^)\s]+(?:\s+"[^"]*")?\)|\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|~~[^~]+~~|\*[^*\n]+\*)/;

  while (remaining.length > 0) {
    const match = tokenRegex.exec(remaining);
    if (!match || match.index === undefined) {
      nodes.push(remaining);
      break;
    }

    if (match.index > 0) {
      nodes.push(remaining.slice(0, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-zinc-900 border border-white/10 px-1.5 py-0.5 font-mono text-[0.875em] text-[#FF8A96]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/.exec(token);
      if (linkMatch) {
        const [, label, rawHref] = linkMatch;
        const href = rawHref.trim();
        if (isSafeHref(href)) {
          if (href.startsWith("/") || href.startsWith("#")) {
            nodes.push(
              <Link key={key} href={href} className="text-[#FF5C6C] hover:underline">
                {renderInline(label, `${key}-l`)}
              </Link>
            );
          } else {
            nodes.push(
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF5C6C] hover:underline"
              >
                {renderInline(label, `${key}-a`)}
              </a>
            );
          }
        } else {
          nodes.push(label);
        }
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("***") && token.endsWith("***")) {
      nodes.push(
        <strong key={key} className="font-semibold italic text-white">
          {renderInline(token.slice(3, -3), `${key}-bi`)}
        </strong>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key} className="font-semibold text-white">
          {renderInline(token.slice(2, -2), `${key}-b`)}
        </strong>
      );
    } else if (token.startsWith("~~") && token.endsWith("~~")) {
      nodes.push(
        <del key={key} className="text-zinc-500">
          {renderInline(token.slice(2, -2), `${key}-s`)}
        </del>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={key} className="italic text-zinc-200">
          {renderInline(token.slice(1, -1), `${key}-i`)}
        </em>
      );
    } else {
      nodes.push(token);
    }

    remaining = remaining.slice(match.index + token.length);
  }

  return nodes;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|") && !trimmed.includes("-")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === "") {
      i++;
      continue;
    }

    // Fenced code blocks
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // consume closing fence
      blocks.push(
        <pre
          key={`pre-${blocks.length}`}
          className="my-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#121214] p-5 text-sm leading-relaxed text-zinc-200"
          data-lang={lang || undefined}
        >
          <code className="font-mono">{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${blocks.length}`} className="my-8 border-white/10" />);
      i++;
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      const key = `h-${blocks.length}`;
      if (level === 1) {
        blocks.push(
          <h1 key={key} className="mt-10 mb-4 text-3xl font-bold tracking-tight text-white">
            {renderInline(text, key)}
          </h1>
        );
      } else if (level === 2) {
        blocks.push(
          <h2 key={key} className="mt-10 mb-4 text-2xl font-bold tracking-tight text-white">
            {renderInline(text, key)}
          </h2>
        );
      } else if (level === 3) {
        blocks.push(
          <h3 key={key} className="mt-8 mb-3 text-xl font-semibold text-white">
            {renderInline(text, key)}
          </h3>
        );
      } else {
        blocks.push(
          <h4 key={key} className="mt-6 mb-2 text-base font-semibold text-white">
            {renderInline(text, key)}
          </h4>
        );
      }
      i++;
      continue;
    }

    // Blockquotes
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      const key = `bq-${blocks.length}`;
      blocks.push(
        <blockquote
          key={key}
          className="my-6 rounded-r-xl border-l-2 border-[#FF5C6C] bg-[#121214] px-5 py-4 text-sm leading-relaxed text-zinc-300"
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx} className={idx > 0 ? "mt-2" : undefined}>
              {renderInline(ql, `${key}-${idx}`)}
            </p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Tables (header row + separator row)
    if (
      trimmed.includes("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|") && lines[i].trim() !== "") {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const key = `tbl-${blocks.length}`;
      blocks.push(
        <div
          key={key}
          className="my-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#121214]"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                {headers.map((cell, ci) => (
                  <th key={ci} className="border-b border-white/10 px-4 py-3 font-semibold text-white">
                    {renderInline(cell, `${key}-h-${ci}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 text-zinc-300">
                      {renderInline(cell, `${key}-r-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ""));
        i++;
      }
      const key = `ul-${blocks.length}`;
      blocks.push(
        <ul key={key} className="mb-5 list-disc space-y-2 pl-6 text-zinc-300">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item, `${key}-${idx}`)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      const key = `ol-${blocks.length}`;
      blocks.push(
        <ol key={key} className="mb-5 list-decimal space-y-2 pl-6 text-zinc-300">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item, `${key}-${idx}`)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (join contiguous plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !/^(#{1,4})\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    const key = `p-${blocks.length}`;
    blocks.push(
      <p key={key} className="mb-4 leading-relaxed text-zinc-300">
        {renderInline(paraLines.join(" "), key)}
      </p>
    );
  }

  return <div>{blocks}</div>;
}

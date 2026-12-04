import React, { Fragment, ReactNode } from 'react';

const INLINE_TOKEN_REGEX =
  /`([^`]+)`|\*\*\*([\s\S]+?)\*\*\*|(?<!\*)\*\*(?!\*)([\s\S]+?)(?<!\*)\*\*(?!\*)|(?<!\*)\*(?!\*)([^\n*][\s\S]*?)(?<!\*)\*(?!\*)/g;

export function renderInlineMarkdown(text: string, keyPrefix = 'in'): ReactNode[] {
  if (!text) return [];

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  const regex = new RegExp(INLINE_TOKEN_REGEX.source, 'g');
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const k = `${keyPrefix}-${idx++}`;
    if (match[1] !== undefined) {
      nodes.push(
        <code
          key={k}
          className="rounded-lg bg-sky-50 border border-sky-200 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-blue-700"
        >
          {match[1]}
        </code>
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <strong key={k} className="font-bold italic text-blue-950">
          {renderInlineMarkdown(match[2], k)}
        </strong>
      );
    } else if (match[3] !== undefined) {
      nodes.push(
        <strong key={k} className="font-bold text-slate-900">
          {renderInlineMarkdown(match[3], k)}
        </strong>
      );
    } else if (match[4] !== undefined) {
      nodes.push(
        <em key={k} className="italic font-medium text-blue-900">
          {renderInlineMarkdown(match[4], k)}
        </em>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.map((node, i) => <Fragment key={`${keyPrefix}-f-${i}`}>{node}</Fragment>);
}

export function InlineFormattedText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  return <span className={className}>{renderInlineMarkdown(text)}</span>;
}

export function FormattedText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  if (!text) return null;

  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const elements: ReactNode[] = [];
  let idx = 0;

  while (idx < lines.length) {
    const rawLine = lines[idx];
    const line = rawLine.trim();

    if (!line) {
      idx += 1;
      continue;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      elements.push(
        <h3 key={`h-${idx}`} className="pt-1 text-base font-extrabold text-slate-900">
          {renderInlineMarkdown(headingMatch[2], `h-${idx}`)}
        </h3>
      );
      idx += 1;
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const listItems: Array<{ main: string; subBullets: string[] }> = [];

      while (idx < lines.length) {
        const current = lines[idx].trim();
        const numMatch = current.match(/^\d+\.\s+(.+)$/);
        if (numMatch) {
          listItems.push({ main: numMatch[1], subBullets: [] });
          idx += 1;
          continue;
        }
        const subMatch = current.match(/^[-•]\s+(.+)$/);
        if (subMatch && listItems.length > 0) {
          listItems[listItems.length - 1].subBullets.push(subMatch[1]);
          idx += 1;
          continue;
        }
        break;
      }

      elements.push(
        <ol key={`ol-${idx}`} className="space-y-3">
          {listItems.map((item, itemIdx) => (
            <li
              key={`oli-${itemIdx}`}
              className="rounded-2xl border border-sky-100 bg-[#F8FBFF] p-3.5 space-y-2"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white shadow-xs">
                  {itemIdx + 1}
                </span>
                <div className="min-w-0 flex-1 leading-relaxed text-slate-800">
                  {renderInlineMarkdown(item.main, `olm-${idx}-${itemIdx}`)}
                </div>
              </div>
              {item.subBullets.length > 0 && (
                <ul className="ml-9 space-y-1.5 border-l-2 border-sky-200 pl-3">
                  {item.subBullets.map((sub, subIdx) => (
                    <li key={`ols-${subIdx}`} className="text-xs sm:text-sm leading-relaxed text-slate-600">
                      {renderInlineMarkdown(sub, `ols-${idx}-${itemIdx}-${subIdx}`)}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    if (/^[-•]\s+/.test(line)) {
      const bullets: string[] = [];
      while (idx < lines.length) {
        const current = lines[idx].trim();
        const bMatch = current.match(/^[-•]\s+(.+)$/);
        if (bMatch) {
          bullets.push(bMatch[1]);
          idx += 1;
        } else {
          break;
        }
      }

      elements.push(
        <ul key={`ul-${idx}`} className="space-y-2 pl-1">
          {bullets.map((b, bIdx) => (
            <li key={`uli-${bIdx}`} className="flex items-start gap-2.5 leading-relaxed">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
              <span>{renderInlineMarkdown(b, `ul-${idx}-${bIdx}`)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    elements.push(
      <p key={`p-${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line, `p-${idx}`)}
      </p>
    );
    idx += 1;
  }

  return <div className={`space-y-3.5 text-sm text-slate-700 ${className}`}>{elements}</div>;
}

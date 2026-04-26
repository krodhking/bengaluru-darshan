'use client';

import AffiliateBox from './AffiliateBox';

/**
 * Simple markdown-style renderer for blog content.
 * 
 * Supported syntax:
 *   ## Heading          → <h2>
 *   ### Subheading      → <h3>
 *   **bold text**       → <strong>
 *   *italic text*       → <em>
 *   ![alt](src)         → <img> with caption
 *   - list item         → <ul><li>
 *   > blockquote        → <blockquote>
 *   ---                 → <hr>
 *   Empty line          → paragraph break
 */

function renderInline(text: string) {
  const parts: (string | React.ReactElement)[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Bold
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    // Italic
    const italicMatch = remaining.match(/\*(.+?)\*/);

    const match = boldMatch && (!italicMatch || (boldMatch.index ?? 0) <= (italicMatch.index ?? 0)) ? boldMatch : italicMatch;

    if (!match || match.index === undefined) {
      parts.push(remaining);
      break;
    }

    if (match.index > 0) parts.push(remaining.slice(0, match.index));

    if (match[0].startsWith('**')) {
      parts.push(<strong key={key++} className="font-semibold text-gray-900">{match[1]}</strong>);
    } else {
      parts.push(<em key={key++} className="italic">{match[1]}</em>);
    }

    remaining = remaining.slice(match.index + match[0].length);
  }

  return parts;
}

function BlogImage({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="my-8">
      <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full rounded-xl shadow-md" />
      {alt && <figcaption className="text-center text-sm text-gray-400 mt-2 italic">{alt}</figcaption>}
    </figure>
  );
}

export default function BlogContent({ content }: { content: string }) {
  const lines = content.split('\n');
  const elements: React.ReactElement[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Empty line — skip
    if (!line.trim()) { i++; continue; }

    // Horizontal rule
    if (line.trim() === '---') {
      elements.push(<hr key={i} className="my-8 border-gray-200" />);
      i++; continue;
    }

    // Image: ![alt](src)
    const imgMatch = line.trim().match(/^!\[(.*)?\]\((.+)\)$/);
    if (imgMatch) {
      elements.push(<BlogImage key={i} alt={imgMatch[1] || ''} src={imgMatch[2]} />);
      i++; continue;
    }

    // Affiliate box: {{affiliate:Destination}}
    const affMatch = line.trim().match(/^\{\{affiliate:(.+)\}\}$/);
    if (affMatch) {
      elements.push(<AffiliateBox key={i} destination={affMatch[1].trim()} />);
      i++; continue;
    }

    // Heading ##
    if (line.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-xl font-bold text-gray-800 mt-8 mb-3">{line.slice(4)}</h3>);
      i++; continue;
    }
    if (line.startsWith('## ')) {
      elements.push(<h2 key={i} className="text-2xl font-bold text-gray-800 mt-10 mb-4">{line.slice(3)}</h2>);
      i++; continue;
    }
    if (line.startsWith('# ')) {
      elements.push(<h2 key={i} className="text-2xl font-bold text-gray-800 mt-10 mb-4">{line.slice(2)}</h2>);
      i++; continue;
    }

    // Table: lines starting with |
    if (line.trim().startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      // Filter out separator rows (|---|---|)
      const dataRows = tableLines.filter(r => !r.match(/^\|[\s\-:|]+\|$/));
      if (dataRows.length > 0) {
        const parseRow = (row: string) => row.split('|').slice(1, -1).map(c => c.trim());
        const headers = parseRow(dataRows[0]);
        const body = dataRows.slice(1);
        elements.push(
          <div key={i} className="my-6 overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  {headers.map((h, j) => (
                    <th key={j} className="px-4 py-3 text-left font-semibold text-gray-700 border-b">{renderInline(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, j) => (
                  <tr key={j} className={j % 2 === 1 ? 'bg-gray-50/50' : ''}>
                    {parseRow(row).map((cell, k) => (
                      <td key={k} className="px-4 py-3 text-gray-600 border-b border-gray-100">{renderInline(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    // Blockquote
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <blockquote key={i} className="my-6 border-l-4 border-[#e85d04] bg-orange-50 px-5 py-4 rounded-r-lg text-gray-700 italic">
          {quoteLines.map((q, j) => <p key={j}>{renderInline(q)}</p>)}
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={i} className="my-4 space-y-2 ml-4">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-gray-700">
              <span className="text-[#e85d04] mt-1.5 text-xs">●</span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Regular paragraph — collect consecutive non-empty, non-special lines
    const paraLines: string[] = [];
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith('# ') && !lines[i].startsWith('## ') && !lines[i].startsWith('### ') && !lines[i].startsWith('> ') && !lines[i].startsWith('- ') && !lines[i].startsWith('![') && !lines[i].trim().startsWith('|') && !lines[i].trim().startsWith('{{affiliate:') && lines[i].trim() !== '---') {
      paraLines.push(lines[i]);
      i++;
    }
    if (paraLines.length > 0) {
      elements.push(
        <p key={i} className="text-gray-700 leading-relaxed mb-4 text-[17px]">
          {renderInline(paraLines.join(' '))}
        </p>
      );
    }
  }

  return <div>{elements}</div>;
}

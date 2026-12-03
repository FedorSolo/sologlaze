import Link from "next/link";
import type { Block } from "@/lib/blog";

// Convierte [texto](/ruta) en links internos.
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className="text-accent underline underline-offset-2 hover:text-accent-hover">
            {m[1]}
          </Link>
        ) : (
          <span key={i}>{p}</span>
        );
      })}
    </>
  );
}

export function BlogBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4 text-body text-text-secondary [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-h3 [&_h2]:text-text-primary [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
      {blocks.map((b, i) => {
        if (b.t === "h2") return <h2 key={i}>{b.text}</h2>;
        if (b.t === "p") return <p key={i}><Inline text={b.text} /></p>;
        if (b.t === "ul" || b.t === "ol") {
          const Tag = b.t;
          return (
            <Tag key={i} className="space-y-1">
              {b.items.map((it, j) => <li key={j}><Inline text={it} /></li>)}
            </Tag>
          );
        }
        return (
          <div key={i} className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {b.head.map((h, j) => <th key={j} className="border border-border bg-surface-muted px-3 py-2 text-left text-text-primary">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((c, k) => <td key={k} className="border border-border px-3 py-2">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

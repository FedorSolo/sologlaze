import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { absoluteUrl } from "@/lib/seo";
import { POSTS } from "@/lib/blog";

export const metadata = {
  title: "Blog de cerámica: esmaltes, conos y técnicas de aplicación",
  description:
    "Artículos para ceramistas: cono 5-6 y 1200 °C, cómo aplicar esmalte en polvo, de qué está hecho un esmalte y diferencias entre baja, media y alta temperatura.",
  alternates: { canonical: absoluteUrl("/blog") },
};

export default function BlogIndex() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
      ],
    },
  ];
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="container py-10 lg:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-secondary">
        <Link href="/">Inicio</Link> / Blog
      </nav>
      <h1 className="mb-3 text-h1 lg:text-h1-lg">Blog de cerámica</h1>
      <p className="mb-10 max-w-2xl text-body text-text-secondary">
        Guías prácticas para ceramistas: temperaturas, conos, preparación y aplicación de esmaltes para gres y vajilla.
      </p>
      <ul className="grid max-w-3xl gap-6">
        {posts.map((p) => (
          <li key={p.slug} className="rounded-lg border border-border p-5">
            <p className="text-xs text-text-secondary">{p.date} · {p.minutes} min de lectura</p>
            <h2 className="mt-1 text-h3 text-text-primary">
              <Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link>
            </h2>
            <p className="mt-2 text-text-secondary">{p.excerpt}</p>
            <Link href={`/blog/${p.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm text-accent hover:underline">
              Leer artículo <ArrowRight size={14} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

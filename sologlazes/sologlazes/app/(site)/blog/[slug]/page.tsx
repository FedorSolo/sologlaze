import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { absoluteUrl } from "@/lib/seo";
import { POSTS, getPost } from "@/lib/blog";
import { BlogBlocks } from "@/components/content/blog-blocks";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { title: post.metaTitle, description: post.description, type: "article", url, publishedTime: post.date },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = absoluteUrl(`/blog/${post.slug}`);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: "es-AR",
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "SoloGlazes", url: absoluteUrl("/") },
      publisher: { "@type": "Organization", name: "SoloGlazes", url: absoluteUrl("/") },
    },
  ];
  const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <div className="container py-10 lg:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-secondary">
        <Link href="/">Inicio</Link> / <Link href="/blog">Blog</Link> / {post.title}
      </nav>
      <article className="max-w-2xl">
        <h1 className="mb-2 text-h1 lg:text-h1-lg">{post.title}</h1>
        <p className="mb-6 text-sm text-text-secondary">SoloGlazes · {post.date} · {post.minutes} min de lectura</p>
        <BlogBlocks blocks={post.blocks} />
        <div className="mt-10 rounded-lg border border-border p-5">
          <p className="mb-3 font-medium text-text-primary">Seguí leyendo</p>
          <ul className="space-y-1">
            {post.related.map((r) => (
              <li key={r.href}><Link href={r.href} className="text-accent hover:underline">{r.label}</Link></li>
            ))}
            {others.map((o) => (
              <li key={o.slug}><Link href={`/blog/${o.slug}`} className="text-accent hover:underline">{o.title}</Link></li>
            ))}
          </ul>
        </div>
        <Link
          href="/catalogo"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Ver esmaltes <ArrowRight size={16} />
        </Link>
      </article>
    </div>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { SITE_URL, playStoreUrl } from "@/lib/links";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const canonical = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.date,
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: post.title }],
    },
  };
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let inList = false;
  let listItems: string[] = [];

  const processInline = (text: string): React.ReactNode => {
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
      const linkMatch = remaining.match(/\[(.+?)\]\((.+?)\)/);

      if (boldMatch && (!linkMatch || (boldMatch.index ?? 0) < (linkMatch.index ?? 0))) {
        const beforeBold = remaining.slice(0, boldMatch.index);
        if (beforeBold) parts.push(beforeBold);
        parts.push(<strong key={key++} className="text-white font-semibold">{boldMatch[1]}</strong>);
        remaining = remaining.slice((boldMatch.index ?? 0) + boldMatch[0].length);
      } else if (linkMatch) {
        const beforeLink = remaining.slice(0, linkMatch.index);
        if (beforeLink) parts.push(beforeLink);
        const href = linkMatch[2];
        const isInternal = href.startsWith("/");
        if (isInternal) {
          parts.push(
            <Link key={key++} href={href} className="text-[#FF5C6C] hover:underline">
              {linkMatch[1]}
            </Link>
          );
        } else {
          parts.push(
            <a
              key={key++}
              href={href}
              className="text-[#FF5C6C] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {linkMatch[1]}
            </a>
          );
        }
        remaining = remaining.slice((linkMatch.index ?? 0) + linkMatch[0].length);
      } else {
        parts.push(remaining);
        break;
      }
    }

    return parts;
  };

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={elements.length} className="list-disc list-inside mb-5 text-zinc-300 space-y-2">
          {listItems.map((item, i) => (
            <li key={i}>{processInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
    inList = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h3 key={i} className="text-xl font-semibold text-white mt-8 mb-3">
          {processInline(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h2 key={i} className="text-2xl font-bold text-white mt-10 mb-4">
          {processInline(line.slice(3))}
        </h2>
      );
    } else if (line.match(/^[-*] /)) {
      inList = true;
      listItems.push(line.slice(2));
    } else if (line.trim() === "") {
      flushList();
    } else {
      flushList();
      elements.push(
        <p key={i} className="text-zinc-300 mb-4 leading-relaxed">
          {processInline(line)}
        </p>
      );
    }
  }

  flushList();

  return <div>{elements}</div>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        url: canonical,
        author: { "@type": "Organization", name: "Strawberry", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Strawberry", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />

      <article className="max-w-3xl mx-auto px-6 py-20">
        <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-white">Strawberry</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-white">Blog</Link>
          <span>/</span>
          <span className="text-[#FF5C6C] truncate">{post.title}</span>
        </nav>

        <header className="mb-10 pb-8 border-b border-white/10">
          <time className="text-xs font-medium uppercase tracking-wider text-[#FF5C6C]">
            Updated {post.date}
          </time>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">{post.description}</p>
        </header>

        <MarkdownContent content={post.content} />

        <section className="mt-14 rounded-3xl border border-white/10 bg-[#121214] p-7">
          <h2 className="text-xl font-bold text-white">Try Strawberry 2.0 on Android</h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Instant Free Guest Mode with zero login required, 46 HD streaming voices, Bluetooth Car
            Mode, and native Android Default Assistant support.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={playStoreUrl(`blog_${post.slug}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:scale-105 transition-transform"
            >
              Get Strawberry on Google Play
            </a>
            <Link
              href="/download"
              className="rounded-full border border-white/15 bg-[#161618] px-5 py-3 text-sm font-medium text-white"
            >
              Desktop QR Code
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-4 text-xs text-zinc-400">
            <Link href="/replace-google-assistant" className="text-[#FF5C6C] hover:underline">
              Replace Google Assistant →
            </Link>
            <Link href="/car-mode-voice-ai" className="text-[#FF5C6C] hover:underline">
              Car Mode Voice AI →
            </Link>
            <Link href="/alternatives" className="text-[#FF5C6C] hover:underline">
              Compare vs Gemini &amp; ChatGPT →
            </Link>
          </div>
        </section>
      </article>

      <Footer />
    </div>
  );
}

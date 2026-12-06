import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/cards";
import { StructuredData } from "@/components/structured-data";
import { CTA } from "@/components/ui";
import { type ArticleBlock, postBySlug, posts } from "@/content/blog-posts";
import { site } from "@/content/site";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return notFound();

  return {
    title: post.seoTitle ? { absolute: post.seoTitle } : post.title,
    description: post.seoDescription ?? post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    ...(post.publishedAt && {
      authors: [{ name: site.person }],
      openGraph: {
        type: "article",
        title: post.seoTitle ?? post.title,
        description: post.seoDescription ?? post.excerpt,
        url: `/blog/${post.slug}`,
        publishedTime: post.publishedAt,
        authors: [site.person],
      },
    }),
  };
}

function renderBlock(block: string | ArticleBlock, index: number) {
  if (typeof block === "string") return <p key={index}>{block}</p>;

  switch (block.type) {
    case "paragraph":
      return <p key={index}>{block.text}</p>;
    case "h2":
      return <h2 id={block.id} key={index} className="scroll-mt-24 font-bold">{block.text}</h2>;
    case "h3":
      return <h3 key={index} className="pt-2 text-xl font-bold">{block.text}</h3>;
    case "list":
      return <ul key={index} className="list-disc space-y-2 pl-6 text-slate-300">
        {block.items.map(item => <li key={item}>{item}</li>)}
      </ul>;
    case "link":
      return <Link key={index} className="focus-ring inline-block font-bold text-cyan underline underline-offset-4" href={block.href}>{block.text}</Link>;
  }
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return notFound();

  const related = posts.filter(item => item.slug !== post.slug).slice(0, 2);
  const sections = post.body.flatMap(block => typeof block !== "string" && block.type === "h2" ? [block] : []);

  return <>
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription ?? post.excerpt,
      mainEntityOfPage: new URL(`/blog/${post.slug}`, site.url).href,
      author: { "@type": "Person", name: site.person, url: new URL("/about", site.url).href },
      ...(post.publishedAt && { datePublished: post.publishedAt }),
      ...(post.image && { image: new URL(post.image.src, site.url).href }),
    }} />
    <article className="wrap py-14">
      <Link className="focus-ring text-sm text-cyan" href="/blog">← All insights</Link>
      <p className="eyebrow mt-10">{post.category} · {post.read}</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">{post.title}</h1>
      <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">{post.excerpt}</p>
      <p className="mt-5 text-sm text-slate-400">
        {post.publishedAt ? <time dateTime={post.publishedAt}>{post.date}</time> : post.date} · By {site.person}
      </p>
      {post.image && <Image className="mt-10 h-auto w-full rounded-3xl border border-white/10" src={post.image.src} width={post.image.width} height={post.image.height} alt={post.image.alt} sizes="(min-width: 1152px) 1120px, calc(100vw - 2rem)" />}
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className={sections.length ? "prose space-y-4" : "prose"}>
          {post.body.map(renderBlock)}
          {!sections.length && <>
            <blockquote className="my-10 border-l-2 border-cyan pl-5 text-xl font-medium text-white">The right system creates more room for better judgment.</blockquote>
            <h2>Put this into practice</h2>
            <p>Begin with one clear decision, give your team a manageable experiment, and make time to learn from the response. Meaningful progress compounds.</p>
          </>}
        </div>
        <aside className="h-fit rounded-xl border border-white/10 p-5 text-sm">
          <p className="font-bold">In this article</p>
          {sections.length ? sections.map(section =>
            <a key={section.id} className="focus-ring mt-3 block text-slate-300 hover:text-cyan" href={`#${section.id}`}>{section.text}</a>
          ) : <>
            <a className="mt-3 block text-slate-300 hover:text-cyan" href="#main">Key ideas</a>
            <a className="mt-2 block text-slate-300 hover:text-cyan" href="#main">Put this into practice</a>
          </>}
          <p className="mt-7 font-bold">Share</p>
          <p className="mt-2 text-slate-400">LinkedIn · Facebook</p>
        </aside>
      </div>
    </article>
    <section className="wrap py-10">
      {post.category === "AI Strategy" && <Link className="focus-ring mb-6 inline-block font-bold text-cyan" href="/services/ai-marketing-strategy">Explore AI marketing strategy consulting →</Link>}
      <h2 className="eyebrow">Keep reading</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">{related.map(item => <BlogCard key={item.slug} post={item} sizes="(min-width: 1152px) 550px, (min-width: 768px) 48vw, calc(100vw - 2rem)" />)}</div>
    </section>
    <CTA />
  </>;
}

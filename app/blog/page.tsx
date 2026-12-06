import type { Metadata } from "next";
import { CTA, Heading } from "@/components/ui";
import { BlogCard } from "@/components/cards";
import { BlogList } from "@/components/blog-list";
import { posts } from "@/content/blog-posts";

export const metadata: Metadata = {
  title: "AI Marketing Insights",
  description: "Read practical advice on AI marketing strategy, content systems, automation, and measuring performance from Ekta Upadhyay.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const [featured] = posts;
  return <>
    <section className="wrap py-20">
      <Heading eyebrow="Insights" title="Ideas for more useful marketing." text="Practical perspectives on AI, content systems, brand growth, and performance." />
      {featured ? <>
        <section className="mt-12">
          <h2 className="eyebrow mb-4">Featured article</h2>
          <BlogCard post={featured} sizes="(min-width: 1152px) 1120px, calc(100vw - 2rem)" />
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Browse articles</h2>
          <BlogList articles={posts.map(post => ({
            slug: post.slug,
            title: post.title,
            excerpt: post.excerpt,
            category: post.category,
            card: <BlogCard post={post} />,
          }))} />
        </section>
      </> : <p className="surface mt-12 rounded-2xl p-8 text-center text-slate-300">No articles have been published yet.</p>}
      <div className="surface mt-16 rounded-3xl p-8">
        <p className="eyebrow">Stay in the loop</p>
        <h2 className="mt-3 text-2xl font-bold">A thoughtful marketing note, occasionally.</h2>
        <p className="mt-2 text-slate-300">Newsletter signup coming soon.</p>
      </div>
    </section>
    <CTA />
  </>;
}

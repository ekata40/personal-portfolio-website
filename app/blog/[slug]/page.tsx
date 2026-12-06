import type { Metadata } from "next";
import {notFound} from "next/navigation"; import Link from "next/link"; import {posts,postBySlug} from "@/content/blog-posts"; import {CTA} from "@/components/ui"; import {BlogCard} from "@/components/cards";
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
  };
}
export default async function Post({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=postBySlug(slug);if(!p)return notFound();const related=posts.filter(x=>x.slug!==p.slug).slice(0,2);return <><article className="wrap py-14"><Link className="focus-ring text-sm text-cyan" href="/blog">← All insights</Link><p className="eyebrow mt-10">{p.category} · {p.read}</p><h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">{p.title}</h1><p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">{p.excerpt}</p><p className="mt-5 text-sm text-slate-400">{p.date} · By Ekta Upadhyay</p><img className="mt-10 h-auto w-full rounded-3xl border border-white/10" src={p.image} alt=""/><div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px]"><div className="prose">{p.body.map((x,i)=><p key={i}>{x}</p>)}<blockquote className="my-10 border-l-2 border-cyan pl-5 text-xl font-medium text-white">The right system creates more room for better judgment.</blockquote><h2>Put this into practice</h2><p>Begin with one clear decision, give your team a manageable experiment, and make time to learn from the response. Meaningful progress compounds.</p></div><aside className="h-fit rounded-xl border border-white/10 p-5 text-sm"><p className="font-bold">In this article</p><a className="mt-3 block text-slate-300 hover:text-cyan" href="#main">Key ideas</a><a className="mt-2 block text-slate-300 hover:text-cyan" href="#main">Put this into practice</a><p className="mt-7 font-bold">Share</p><p className="mt-2 text-slate-400">LinkedIn · Facebook</p></aside></div></article><section className="wrap py-10"><p className="eyebrow">Keep reading</p><div className="mt-5 grid gap-5 md:grid-cols-2">{related.map(x=><BlogCard key={x.slug} post={x}/>)}</div></section><CTA/></>}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCard, ServiceCard } from "@/components/cards";
import { StructuredData } from "@/components/structured-data";
import { Button, CTA, Heading } from "@/components/ui";
import { posts } from "@/content/blog-posts";
import { services } from "@/content/services";
import { site } from "@/content/site";
import portrait from "@/public/ekta-picture.jpg";

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Consultant for Small Businesses in Nepal" },
  description: "Ekta Upadhyay helps small businesses in Nepal plan campaigns, create useful content, and track what brings in inquiries. Book a marketing consultation.",
  alternates: { canonical: "/" },
};

const process = [
  { title: "Discover", description: "Review your audience, goals, and current marketing to decide where to focus." },
  { title: "Plan", description: "Choose the channels, content, and AI tools that fit your goals and resources." },
  { title: "Improve", description: "Track what brings in inquiries and use the results to decide what to adjust." },
];

export default function Home() {
  return <>
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: new URL("/", site.url).href,
      publisher: { "@type": "Person", name: site.person, url: new URL("/about", site.url).href },
    }} />
    <section className="wrap grid min-h-[650px] items-center gap-12 py-20 lg:grid-cols-[1.1fr_.9fr]">
      <div>
        <p className="eyebrow">Marketing consulting by Ekta Upadhyay</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          <span className="bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent">Digital marketing consultant</span> for small businesses in Nepal
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
          I help small teams plan campaigns, create content that answers customer questions, and track what brings in inquiries. I also help you choose where AI can save time.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact">Book a Consultation</Button>
          <Button href="/services" secondary>Explore Services</Button>
        </div>
      </div>
      <div className="surface relative aspect-square overflow-hidden rounded-[2rem]">
        <Image
          className="absolute inset-0 h-full w-full object-cover"
          src={portrait}
          alt="Portrait of Ekta Upadhyay"
          sizes="(min-width: 1152px) 482px, (min-width: 1024px) 43vw, calc(100vw - 2rem)"
          priority
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090b12] via-[#090b12]/10 to-[#0b455d]/10" />
      </div>
    </section>

    <section className="border-y border-white/10 bg-white/[.025]">
      <div className="wrap grid grid-cols-2 gap-6 py-7 text-center text-sm font-bold text-slate-200 sm:grid-cols-4">
        <span>AI Strategy</span><span>Growth Marketing</span><span>Content Systems</span><span>Performance Insights</span>
      </div>
    </section>

    <section className="wrap grid gap-10 py-24 lg:grid-cols-2">
      <Heading as="h2" eyebrow="About" title="Meet your marketing consultant" text="I help you decide where AI fits into your marketing and give your team a plan it can manage." />
      <div className="surface rounded-3xl p-8">
        <p className="text-2xl font-semibold leading-9">“The goal isn’t more technology. It’s more thoughtful, useful marketing.”</p>
        <Link className="focus-ring mt-7 inline-block font-bold text-cyan" href="/about">About Ekta Upadhyay →</Link>
      </div>
    </section>

    <section className="wrap py-12">
      <Heading as="h2" title="Digital marketing services" text="Get help with a specific task, such as planning content or automating follow-ups, or build a strategy across channels." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map(service => <ServiceCard key={service.slug} service={service} />)}
      </div>
    </section>

    <section className="wrap py-24">
      <Heading as="h2" title="How consulting works" />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {process.map(step => <div className="surface rounded-2xl p-7" key={step.title}>
          <h3 className="text-xl font-bold">{step.title}</h3>
          <p className="mt-3 leading-7 text-slate-300">{step.description}</p>
        </div>)}
      </div>
    </section>

    <section className="wrap py-12">
      <Heading as="h2" title="Latest marketing insights" text="Read practical advice on using AI, planning content, and tracking your marketing." />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {posts.slice(0, 3).map(post => <BlogCard key={post.slug} post={post} />)}
      </div>
    </section>
    <CTA />
  </>;
}

import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/cards";
import { FAQ } from "@/components/faq";
import { CTA, Heading } from "@/components/ui";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: { absolute: "AI Marketing in Nepal | Services by Ekta Upadhyay" },
  description: "Explore Ekta Upadhyay’s AI marketing services in Nepal, including strategy, content, social media, automation, and analytics. Book a consultation.",
  alternates: { canonical: "/services" },
};

const questions = [
  {
    q: "Can we begin with one focused project?",
    a: "Yes. You can start with a priority such as planning content or reviewing customer follow-ups, then decide whether you need broader support.",
  },
  {
    q: "Do you work with in-house teams?",
    a: "Yes. I work with your team to build a plan that fits how you already work and clarify who will handle the next steps.",
  },
];

export default function Services() {
  return <>
    <section className="wrap py-20">
      <Heading
        title="AI marketing services in Nepal"
        text="I help businesses choose where AI can support their marketing, from planning content and social campaigns to automating follow-ups and measuring results."
      />
      <div className="mt-12">
        <Heading as="h2" title="Explore consulting services" />
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </div>
    </section>

    <section className="wrap grid gap-10 py-16 lg:grid-cols-2">
      <div>
        <h2 className="text-3xl font-bold">How we choose where to start</h2>
        <p className="mt-4 leading-7 text-slate-300">
          We review your goals, current marketing, and the time your team has. Then we choose a priority, agree on next steps, and decide how to measure progress.
        </p>
        <Link className="focus-ring mt-4 inline-block font-bold text-cyan" href="/blog/ai-marketing-consultant-nepal">
          Read the guide to AI marketing consulting in Nepal →
        </Link>
      </div>
      <div>
        <h2 className="mb-4 text-3xl font-bold">Frequently asked questions</h2>
        <FAQ items={questions} />
      </div>
    </section>
    <CTA />
  </>;
}

import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import { site } from "@/content/site";
import {notFound} from "next/navigation"; import Link from "next/link"; import {services,serviceBySlug} from "@/content/services"; import {Heading,Button,CTA} from "@/components/ui"; import {FAQ} from "@/components/faq";
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return notFound();
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function Service({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=serviceBySlug(slug);if(!s)return notFound();return <><StructuredData data={{
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  description: s.summary,
  url: new URL(`/services/${s.slug}`, site.url).href,
  provider: { "@type": "Person", name: site.person, url: new URL("/about", site.url).href },
}} /><section className="wrap py-12"><nav aria-label="Breadcrumb" className="text-sm text-slate-400"><Link className="focus-ring hover:text-cyan" href="/services">Services</Link> <span aria-hidden> / </span><span>{s.title}</span></nav><div className="mt-10"><Heading eyebrow="Service" title={s.title} text={s.summary}/><div className="mt-7"><Button href="/contact">Book a Consultation</Button></div></div></section><section className="wrap grid gap-5 py-10 md:grid-cols-2"><div className="surface rounded-2xl p-7"><h2 className="text-xl font-bold">Who it’s for</h2><p className="mt-3 leading-7 text-slate-300">{s.for}</p><h2 className="mt-7 text-xl font-bold">Challenges solved</h2><ul className="mt-3 space-y-2 text-slate-300">{s.challenges.map(x=><li key={x}>• {x}</li>)}</ul></div><div className="surface rounded-2xl p-7"><h2 className="text-xl font-bold">What you’ll receive</h2><ul className="mt-3 space-y-2 text-slate-300">{s.deliverables.map(x=><li key={x}>• {x}</li>)}</ul><h2 className="mt-7 text-xl font-bold">Expected outcomes</h2><ul className="mt-3 space-y-2 text-slate-300">{s.outcomes.map(x=><li key={x}>• {x}</li>)}</ul></div></section><section className="wrap grid gap-10 py-14 lg:grid-cols-2"><div><p className="eyebrow">A collaborative timeline</p><h2 className="mt-3 text-3xl font-bold">Understand → focus → activate.</h2><p className="mt-4 leading-7 text-slate-300">We align on the opportunity, build a useful plan, and create an implementation rhythm that fits your team. Timing is confirmed around the scope of your engagement.</p></div><div><h2 className="eyebrow mb-4">Frequently asked questions</h2><FAQ items={s.faq}/></div></section><CTA/></>}

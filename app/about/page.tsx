import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTA, Heading } from "@/components/ui";
import portrait from "@/public/ekta-picture.jpg";

export const metadata: Metadata = {
  title: { absolute: "About Ekta Upadhyay | AI Digital Marketing in Nepal" },
  description: "Meet Ekta Upadhyay, an AI digital marketing consultant in Nepal. Learn how she helps businesses set priorities, choose useful tools, and measure results.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return <>
    <section className="wrap py-20">
      <Heading
        title="About Ekta Upadhyay"
        text="I’m an AI digital marketing consultant in Nepal. I help businesses decide where AI fits into their marketing and build a plan their team can manage."
      />
      <div className="mt-14 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <figure className="surface min-h-80 overflow-hidden rounded-3xl">
          <Image
            className="h-full min-h-80 w-full object-cover"
            src={portrait}
            alt="Portrait of Ekta Upadhyay"
            sizes="(min-width: 1152px) 432px, (min-width: 1024px) 39vw, calc(100vw - 2rem)"
          />
        </figure>
        <div className="prose space-y-4">
          <h2 className="font-bold">How I approach AI marketing</h2>
          <p>I start with your business goals, the people you want to reach, and the results you want to measure. That helps us choose a few practical ways to use AI.</p>
          <p>Depending on your goal, that might mean planning content around customer questions or tracking which channels bring in inquiries.</p>
          <Link className="focus-ring inline-block font-bold text-cyan" href="/services/ai-marketing-strategy">Explore AI marketing strategy →</Link>

          <h2 className="font-bold">What guides my work</h2>
          <ul className="list-disc space-y-3 pl-5 text-slate-300">
            <li>Use evidence to decide what to try.</li>
            <li>Choose tools and processes your team can manage.</li>
            <li>Explain recommendations so you can decide what to do next.</li>
          </ul>
          <Link className="focus-ring inline-block font-bold text-cyan" href="/blog/ai-marketing-consultant-nepal">Read the AI consulting guide for businesses in Nepal →</Link>
        </div>
      </div>
    </section>
    <CTA />
  </>;
}

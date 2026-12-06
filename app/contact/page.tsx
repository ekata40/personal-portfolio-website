import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Heading } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "AI Digital Marketing Consultation | Ekta Upadhyay" },
  description: "Contact Ekta Upadhyay to request an AI digital marketing consultation. Share your business goals and the kind of marketing support you need.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section className="wrap py-20">
      <Heading
        title="Book an AI digital marketing consultation"
        text="Tell me about your business, what you’d like to improve, and where you need support. We can discuss a practical first step for your marketing."
      />
      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)]">
        <aside className="surface rounded-3xl p-7">
          <h2 className="text-xl font-bold">Contact Ekta Upadhyay</h2>
          <a className="focus-ring mt-5 block break-words text-cyan hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="focus-ring mt-3 block text-cyan hover:underline" href={`tel:${site.phone}`}>{site.phone}</a>
          <p className="mt-3 leading-7 text-slate-300">{site.address}</p>
          <p className="mt-4 leading-7 text-slate-300">Consultations can begin online or by arrangement.</p>
        </aside>
        <div>
          <h2 className="mb-3 text-xl font-bold">Send a consultation request</h2>
          <p className="mb-5 leading-7 text-slate-300">
            Unsure which option to select? <Link className="focus-ring text-cyan underline underline-offset-4" href="/services">Explore the marketing services</Link> before filling out the form.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

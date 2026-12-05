import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import fleetLight from "@/assets/fleet_light.jpg";
import businessCardSocial from "@/assets/business-card-social.jpg";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { WhatsAppMark } from "@/components/site/WhatsAppMark";
import { contact, listDetail, locationUrl, mailHref, mixDesign, mixDesignDetail, mixGrades, pageHead, siteUrl, supplyTerms, supplyTermsDetail, waHref } from "@/lib/site";
import { PhoneRow } from "@/components/site/PhoneRow";
import { BusinessCard } from "@/components/site/BusinessCard";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => pageHead(
    "Contact Us",
    "Contact Shree Rama Ready Mix Concrete for quotes, grade advice and delivery scheduling. Call, WhatsApp, email, view our business card or find our Mahabubnagar District plant on Google Maps.",
    "/contact",
    {
      image: {
        url: `${siteUrl}${businessCardSocial}`,
        alt: "Shree Rama Ready Mix Concrete official business card with phone numbers, plant address, email and website",
      },
      // Described for search engines; nothing here is shown to visitors.
      details: [
        listDetail("quote-checklist", "Details to keep ready for a quote", checklist.map((name) => ({ name }))),
        mixDesignDetail,
        supplyTermsDetail,
      ],
      photos: [{ src: fleetLight, caption: "Shree Rama concrete mixer fleet at the batching plant" }],
    },
  ),
  component: Contact,
});

const checklist = ["Concrete grade (e.g. M20, M25)", "Approximate quantity in cubic metres", "Site location and access details", "Preferred pour date and time", "Whether a concrete pump is needed"];

// Pre-filled into the chat from the "Keep these details ready" card, so the visitor only fills in the blanks.
const quoteMessage = "Hello Shree Rama Ready Mix Concrete, I would like a quote.\nConcrete grade: \nQuantity (cubic metres): \nSite location: \nPreferred pour date and time: \nConcrete pump needed: ";

const label = "text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:pt-1";
const value = "inline-flex items-center gap-3 text-base font-semibold text-primary underline-offset-4 hover:underline md:text-lg";

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's plan your next pour." text="Reach out for a quote, grade advice or to schedule a delivery." image={fleetLight} />
      <section className="container-x grid gap-8 py-14 md:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <Eyebrow>Talk to us</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-primary md:text-3xl">Call or write to our sales team.</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">Call or WhatsApp either number, or tap the email address to write to us. We reply with a quote, grade advice or a delivery time.</p>
          <BusinessCard />
        </div>
        <dl className="divide-y divide-border border-y border-border">
          <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className={label}>Call or WhatsApp</dt>
            <dd className="grid max-w-sm gap-3 text-base md:text-lg">
              {contact.phones.map((p) => <PhoneRow key={p} phone={p} />)}
            </dd>
          </div>
          <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className={label}>Email us</dt>
            <dd><a href={mailHref} aria-label={`Email ${contact.email}`} className={`${value} break-all`}><Mail className="size-4 shrink-0 text-accent" />{contact.email}</a></dd>
          </div>
          <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className={label}>Working hours</dt>
            <dd>
              <p className="inline-flex items-center gap-3 text-base font-semibold text-primary md:text-lg"><Clock className="size-4 shrink-0 text-accent" />{contact.hours}</p>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">{contact.hoursNote}</p>
            </dd>
          </div>
          <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className={label}>Our plant</dt>
            <dd><a href={locationUrl} target="_blank" rel="noopener noreferrer" className={value}><MapPin className="size-4 shrink-0 text-accent" />View on Google Maps<ArrowUpRight className="size-4 shrink-0 text-accent" /></a></dd>
          </div>
        </dl>
      </section>
      <section className="container-x grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-sky-tint p-7 shadow-soft md:p-10">
          <span className="grid size-11 place-items-center rounded-xl border border-border bg-card text-accent"><MapPin className="size-5" /></span>
          <h2 className="mt-5 text-2xl font-bold text-primary">Visit our plant</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">Open our location in Google Maps for directions to the Shree Rama batching plant.</p>
          <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm mt-6">Open in Google Maps <ArrowUpRight className="size-4" /></a>
        </div>
        <div className="rounded-2xl border border-border bg-card p-7 md:p-10">
          <Eyebrow>For a fast quote</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold text-primary">Keep these details ready</h2>
          <ul className="mt-5 grid gap-3 text-sm md:text-base">
            {checklist.map((c, i) => <li key={c} className="flex items-center gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full border border-border text-xs font-semibold text-primary">{i + 1}</span>{c}</li>)}
          </ul>
          <a href={waHref(quoteMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-6">Send on WhatsApp <WhatsAppMark className="size-4 shrink-0" /></a>
        </div>
      </section>
      <section className="container-x mt-14 grid gap-10 pb-28 md:mt-16 md:pb-32 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <div className="min-w-0">
          <Eyebrow>What goes into your quote</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold text-primary">Our mix for each grade</h2>
          <p className="mt-3 max-w-xl leading-[1.75] text-muted-foreground">Every quotation states the exact mix we supply. Quantities are in kilograms for one cubic metre of concrete.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Material</th>
                  {mixGrades.map((g) => <th key={g} scope="col" className="px-3 py-3 text-right font-semibold">{g}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mixDesign.map((row) => (
                  <tr key={row.material} className="odd:bg-muted/40">
                    <th scope="row" className="px-4 py-3 font-medium text-primary">{row.material}</th>
                    {row.values.map((v, i) => <td key={mixGrades[i]} className="px-3 py-3 text-right tabular-nums">{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="self-start rounded-2xl border border-border bg-card p-7 md:p-8">
          <Eyebrow>Good to know</Eyebrow>
          <h2 className="mt-4 text-xl font-bold text-primary">Supply terms</h2>
          <ul className="mt-5 grid gap-3 text-sm md:text-base">
            {supplyTerms.map((t) => <li key={t} className="flex gap-3 leading-relaxed"><span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />{t}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}

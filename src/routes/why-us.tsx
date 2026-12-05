import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import whyusFleet from "@/assets/whyus_fleet.jpg";
import pour from "@/assets/pour.jpg";
import { PageHero, Eyebrow } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { baseLocation, contact, listDetail, pageHead, stepsDetail, supplyTerms, supplyTermsDetail } from "@/lib/site";

export const Route = createFileRoute("/why-us")({
  staticData: { sitemap: true },
  head: () => pageHead("Why Choose Us", "Why builders choose Shree Rama Ready Mix Concrete: tested quality, accurate batching, on-time delivery and expert support in Mahabubnagar District and nearby areas.", "/why-us", {
    // Described for search engines; nothing here is shown to visitors.
    details: [
      listDetail("reasons", "Why choose Shree Rama Ready Mix Concrete", reasons.map(({ title, text }) => ({ name: title, description: text }))),
      listDetail("quality-checks", "Quality checks", checks.map(({ title, text }) => ({ name: title, description: text }))),
      listDetail("standards", "Indian Standards we follow", standards.map(({ code, title, text }) => ({ name: `${code}: ${title}`, description: text }))),
      listDetail("grades-in-detail", "Concrete grades in detail", detailedGrades.map(({ name, use, text }) => ({ name: `${name}: ${use}`, description: text }))),
      stepsDetail("how-an-order-works", "How an order works", steps.map(({ title, text }) => ({ name: title, description: text }))),
      supplyTermsDetail,
    ],
    photos: [
      { src: pour, caption: "Concrete being placed on site" },
      { src: whyusFleet, caption: "Shree Rama Ready Mix Concrete mixer truck parked in front of the batching plant silos" },
    ],
  }),
  component: WhyUs,
});

const reasons = [
  { title: "Tested quality", text: "Raw materials and finished concrete are checked in our lab, with 7-day and 28-day cube strength reports available for every grade. These checks give your engineer a clear record of the concrete supplied and help you build with confidence." },
  { title: "Accurate batching", text: "Computerised weighing of cement, fly ash, aggregates, water and admixtures keeps every load aligned with the approved mix design. Each batch is recorded, helping maintain consistency from the first truck to the last." },
  { title: "On-time delivery", text: "We schedule each pour around your crew, pump and site access. Trucks leave the plant in a planned order and at planned intervals, helping avoid idle labour, rushed placement and cold joints." },
  { title: "Reliable fleet and pumping", text: "Well-maintained transit mixers keep the concrete moving throughout the journey. Pump support is available for upper floors, deep foundations and difficult access, helping large pours continue without an avoidable gap." },
  { title: "Cost-effective construction", text: "Ready-mix removes the need for on-site cement and aggregate storage, reduces manual mixing and keeps material wastage to a minimum. Your crew can concentrate on placing and finishing concrete rather than producing it." },
  { title: "Expert support", text: "Our team helps with grade selection, mix requirements, admixtures, placement and curing. We stay involved from the first enquiry through dispatch and delivery, so you always know who to call during the pour." },
];

const checks = [
  { title: "Raw materials on arrival", text: "Cement, aggregates, sand and admixtures are inspected when they reach the plant. Only approved material goes into production, creating a controlled starting point for every mix." },
  { title: "Weighed to the mix design", text: "Cement, fly ash, aggregates, water and admixture are weighed to the approved proportions for the grade ordered. Computerised batching reduces the variation that comes with measuring materials by volume on site." },
  { title: "Fresh-concrete checks", text: "Workability is assessed on fresh concrete before dispatch so the mix suits the placement method on your site. The delivery plan also considers travel time and the sequence in which your crew will place each load." },
  { title: "Cube strength reports", text: "Cubes are tested at 7 and 28 days, and reports are available for every grade we supply. Tell our team which project records you need when arranging supply so the reports can be kept ready for your engineer." },
];

const standards = [
  { code: "IS 456", title: "Plain and reinforced concrete", text: "The standard our mix designs and supply are aligned with for plain and reinforced concrete work, including the requirements that guide durable structural construction." },
  { code: "IS 10262", title: "Concrete mix proportioning", text: "The recognised method used to proportion a mix for its target strength and workability, taking account of the materials and conditions specified for the project." },
  { code: "IS 4926", title: "Ready-mixed concrete", text: "The practice for producing, controlling and delivering ready-mixed concrete, connecting plant quality control with the concrete that arrives at your site." },
];

const detailedGrades = [
  { name: "M10", use: "PCC and levelling work", text: "A lean grade commonly used for plain cement concrete, levelling courses and creating a clean, even base below floors or footings. It is intended for non-structural applications rather than reinforced load-bearing members." },
  { name: "M15", use: "PCC, flooring bases and non-structural work", text: "Commonly selected for plain concrete, levelling and flooring-base applications where the engineer calls for this grade. It provides a uniform plant-mixed alternative to site mixing, with controlled proportions in every load." },
  { name: "M20", use: "Residential foundations, slabs, beams and columns", text: "A widely used grade for reinforced residential construction, including footings, slabs, beams and columns. The mix can be planned for the required workability and placement method, whether concrete is discharged directly or placed by pump." },
  { name: "M25", use: "Higher-strength residential and commercial RCC", text: "Used where the structural design calls for higher strength than M20, including demanding slabs, beams, columns and footings. As with every structural grade, the final selection belongs to your structural engineer." },
  { name: "M30", use: "Commercial buildings, heavy slabs and pavements", text: "Suitable for projects where greater strength and closely controlled production are required. It is commonly considered for commercial structures, heavy slabs, pavements and industrial floors designed for this grade." },
  { name: "M35", use: "Demanding structural and industrial work", text: "A higher-strength grade for structures designed to carry greater loads or meet more demanding performance requirements. Batching, workability, transport, placement and curing all need to be coordinated carefully to achieve the intended result." },
  { name: "M40", use: "Heavily loaded columns, beams and structural members", text: "Our highest standard grade, used for heavily loaded and demanding structural work specified by the engineer. Precise batching and disciplined site practice are especially important, and strength reports help document performance." },
  { name: "Customised grades", use: "Concrete designed around your specification", text: "Where the standard range does not meet the requirement, we can design and supply concrete to your engineer's specification. Strength, workability, setting time, durability and placement needs can be considered together, with testing before dispatch." },
];

const steps = [
  { title: "Share your requirement", text: "Tell us the grade, quantity in cubic metres, site location, pour date and placement method. Details of truck access and pumping needs help us plan accurately." },
  { title: "Confirm the mix design and quote", text: "We review the requirement, confirm the suitable standard or customised mix, and prepare a clear quotation for the grade, quantity and delivery plan." },
  { title: "Schedule and prepare the pour", text: "Dispatch is planned around your crew and site readiness. We agree the start time, truck sequence and delivery interval before the first mixer leaves the plant." },
  { title: "Deliver, place and cure", text: "Concrete arrives in transit mixers with pump support where arranged. After placement, follow your engineer's guidance on finishing, curing and removing formwork so the concrete can develop its intended strength." },
];

function WhyUs() {
  return (
    <>
      <PageHero eyebrow="Why Us" title="The reliable choice for stronger construction." text="Quality, precision and punctuality — the three things every pour depends on." image={pour} />

      {/* Reasons — open editorial layout, with no content boxes */}
      <section className="bg-card py-20 md:py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <Eyebrow>Why choose us</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">Six things every pour depends on.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">A successful pour is the result of many small decisions made correctly: accepting the right materials, following the mix design, checking fresh concrete and sending trucks at the right time. Our daily work is organised around those details.</p>
          </div>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {reasons.map(({ title, text }, i) => (
              <article key={title} className="border-t border-border pt-6">
                <p className="font-display text-sm font-bold tracking-[0.18em] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-2xl font-bold leading-snug text-primary">{title}</h3>
                <p className="mt-3 leading-[1.8] text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quality checks */}
      <section className="container-x py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Quality checks</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">Checked at every stage, not only at the end.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Quality is built in step by step. Four connected checks sit between a raw material arriving at the plant and a finished strength report reaching your engineer.</p>
          </div>
          <div className="border-y border-border">
            {checks.map(({ title, text }, i) => (
              <article key={title} className={`py-7 ${i > 0 ? "border-t border-border" : ""}`}>
                <p className="font-display text-sm font-bold tracking-[0.18em] text-accent">Check {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-bold text-primary md:text-2xl">{title}</h3>
                <p className="mt-3 leading-[1.8] text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="border-y border-border bg-card py-16 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>Standards &amp; reports</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">Built to recognised standards.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Our concrete is designed and produced in line with Indian Standards, and cube strength reports back up every grade we supply.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Registered supplier · GSTIN {contact.gst}</p>
          </div>
          <div>
            {standards.map((standard) => (
              <article key={standard.code} className="border-t border-border py-6 first:pt-0">
                <h3 className="font-display text-2xl font-bold text-accent">{standard.code}</h3>
                <p className="mt-2 text-lg font-bold text-primary">{standard.title}</p>
                <p className="mt-3 leading-[1.75] text-muted-foreground">{standard.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Individual grade guidance */}
      <section className="container-x py-20 md:py-24">
        <div className="max-w-3xl">
          <Eyebrow>Grades we supply</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">Understand M10 to M40 — and when a customised mix makes sense.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">The number after “M” refers to the grade's characteristic 28-day cube compressive strength in N/mm². Strength is only one part of the specification: exposure, member size, reinforcement, workability and placement method also matter.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">The uses below are a practical guide, not a structural design instruction. Your structural engineer should confirm the grade, and our team will then plan the approved mix and delivery around your site.</p>
        </div>
        <div className="mt-12 grid gap-x-16 md:grid-cols-2">
          {detailedGrades.map((grade) => (
            <article key={grade.name} className="border-t border-border py-7">
              <h3 className="font-display text-3xl font-bold tracking-tight text-accent">{grade.name}</h3>
              <p className="mt-2 text-lg font-bold leading-snug text-primary">{grade.use}</p>
              <p className="mt-3 leading-[1.8] text-muted-foreground">{grade.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 max-w-3xl border-t-2 border-accent pt-7">
          <h3 className="text-2xl font-bold text-primary">How we confirm the right mix for your project</h3>
          <p className="mt-4 leading-[1.8] text-muted-foreground">Share the structural requirement, exposure conditions, quantity, pour schedule and whether the concrete will be pumped. For customised work, send the engineer's specification so strength, workability, setting time and durability can be considered together before supply begins.</p>
          <Link to="/contact" className="btn btn-outline btn-sm mt-6">Ask for grade advice <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-card py-20 md:py-24">
        <div className="container-x grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <img src={whyusFleet} alt="Shree Rama Ready Mix Concrete mixer truck parked in front of the batching plant silos" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift lg:sticky lg:top-28" />
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">Simple from order to pour.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Clear information at the beginning helps everything that follows run smoothly. These are the four stages we use to plan and complete your supply.</p>
            <div className="mt-8">
              {steps.map(({ title, text }, i) => (
                <article key={title} className="border-t border-border py-6">
                  <p className="font-display text-sm font-bold tracking-[0.18em] text-accent">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl font-bold text-primary">{title}</h3>
                  <p className="mt-3 leading-[1.75] text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Good to know */}
      <section className="container-x py-16 md:py-20">
        <div className="max-w-2xl">
          <Eyebrow>Good to know</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">Practical details before you arrange supply.</h2>
        </div>
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-3">
          <article className="border-t border-border pt-6">
            <h3 className="text-xl font-bold text-primary">{contact.hours}</h3>
            <p className="mt-3 leading-[1.75] text-muted-foreground">{contact.hoursNote}</p>
          </article>
          <article className="border-t border-border pt-6">
            <h3 className="text-xl font-bold text-primary">Where we deliver</h3>
            <p className="mt-3 leading-[1.75] text-muted-foreground">We supply across {baseLocation} and the nearby areas. Tell us the site location, truck access and pour point so we can build the delivery plan around the actual conditions on your site.</p>
          </article>
          <article className="border-t border-border pt-6">
            <h3 className="text-xl font-bold text-primary">Supply terms</h3>
            <div className="mt-3 space-y-3">
              {supplyTerms.map((term) => <p key={term} className="leading-[1.75] text-muted-foreground">{term}</p>)}
            </div>
          </article>
        </div>
      </section>

      <CtaBand showProducts={false} />
    </>
  );
}

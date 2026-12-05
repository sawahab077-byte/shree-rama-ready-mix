import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock, Gem, Handshake, Mail, MapPin, Phone, Quote } from "lucide-react";
import heroBg from "@/assets/mixer_truck_silos.webp";
import heroWide from "@/assets/mixer_truck_silos_wide.webp";
import pour from "@/assets/pour.jpg";
import slab from "@/assets/slab.jpg";
import fleet from "@/assets/fleet.jpg";
import lightFleet from "@/assets/fleet_light.jpg";
import skyline from "@/assets/skyline.jpg";
import introPlant from "@/assets/intro_plant.jpg";
import introPour from "@/assets/intro_pour.jpg";
import { Eyebrow } from "@/components/site/PageHero";
import { TruckBand } from "@/components/site/TruckBand";
import { PhotoBackdrop } from "@/components/site/PhotoBackdrop";
import lightBg from "@/assets/light_background.jpg";
import { TouchBackdrop } from "@/components/site/TouchBackdrop";
import { contact, homeTitle, listDetail, locationUrl, pageHead, mailHref, siteDescription, stepsDetail, telHref } from "@/lib/site";

// Each hero photo is fetched only on the screen size that shows it.
const blankPixel = "data:image/gif;base64,R0lGODlhAQABAAAAACw=";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => {
    // Everything on the page, described for search engines; nothing here is shown to visitors.
    const base = pageHead(homeTitle, siteDescription, "/", {
      details: [
        listDetail("highlights", "What we stand for", highlights.map(({ title }) => ({ name: title }))),
        listDetail("where-we-deliver", "Kinds of construction we supply", sectors.map(({ title, text }) => ({ name: title, description: text }))),
        stepsDetail("how-we-work", "How to order ready-mix concrete", steps.map(([name, description]) => ({ name, description }))),
        listDetail("about-ready-mix-concrete", "About ready-mix concrete", guide.map(([name, ...text]) => ({ name, description: text.join(" ") }))),
        listDetail("services", "Our services", serviceOverview.map(({ title, text }) => ({ name: title, description: text }))),
        listDetail("why-choose-us", "Why choose us", whyChooseUs.map(({ title, text }) => ({ name: title, description: text }))),
      ],
      photos: [
        { src: heroWide, caption: "Shree Rama Ready Mix Concrete mixer trucks in front of the batching plant silos" },
        { src: heroBg, caption: "Shree Rama Ready Mix Concrete mixer truck and plant silos" },
        { src: introPlant, caption: "Batching plant with silos and a transit mixer" },
        { src: introPour, caption: "Crew placing pumped concrete on a reinforced slab" },
        { src: slab, caption: "Commercial slabs" },
        { src: pour, caption: "Foundations" },
        { src: skyline, caption: "High-rise frames" },
        { src: fleet, caption: "Large pours" },
        { src: lightFleet, caption: "Shree Rama concrete mixer fleet at the batching plant" },
      ],
    });
    return {
      ...base,
      // Start the hero photo for this screen size before the page finishes loading.
      links: [
        ...base.links,
        { rel: "preload", as: "image", href: heroBg, media: "(max-width: 1023px)", fetchPriority: "high" },
        { rel: "preload", as: "image", href: heroWide, media: "(min-width: 1024px)", fetchPriority: "high" },
      ],
    };
  },
  component: Index,
});

const highlights = [
  { icon: Gem, title: "Superior Quality Concrete" },
  { icon: Clock, title: "On-Time Delivery" },
  { icon: Handshake, title: "Trusted by Builders" },
];

const sectors = [
  { title: "Residential", text: "Individual homes, villas and apartment blocks — footings, columns, beams and slabs." },
  { title: "Commercial", text: "Offices, retail and commercial complexes with large, tightly scheduled pours." },
  { title: "Industrial", text: "Warehouses, sheds and heavy-duty floors that need high-strength, durable mixes." },
  { title: "Infrastructure", text: "Roads, bridges and public works supplied to specification, pour after pour." },
];

const steps = [
  ["Share your requirement", "Tell us the grade, quantity, site location and pour date."],
  ["Mix design & quote", "We confirm the right mix for your structure and send a clear quotation."],
  ["Batching & testing", "Concrete is batched by computer and checked before it leaves the plant."],
  ["Delivery & pour", "Transit mixers arrive in a planned sequence, with pump support if needed."],
] as const;

const guide = [
  ["What it is", "Ready-mix concrete is concrete that is made in a batching plant instead of on your site. Cement, sand, aggregates, water and admixtures are weighed by a computer to a fixed recipe, mixed, and loaded into a transit mixer. The drum keeps turning on the road so the concrete reaches you fresh, uniform and ready to place.", "Because every batch follows the same recipe, the strength you are promised is the strength you get — in the first truck and in the last."],
  ["How it differs from mixing on site", "Site mixing depends on the people and the day: materials are measured by eye or by volume, water is added by feel, and quality changes from one batch to the next. It also needs space for cement bags, sand and aggregates, and it leaves dust and waste behind.", "With ready-mix, nothing is stored on your site, large pours finish in hours rather than days, and the mix is checked before it leaves the plant. You pay for the concrete you use, not for the material you lose."],
  ["Understanding the grades", "The grade tells you how strong the concrete will be after 28 days. In M20, the number means a strength of 20 newtons per square millimetre. Lower grades such as M10 and M15 are used for levelling and base layers. M20 and M25 are common for house slabs, beams, columns and footings. M30 to M40 are used where loads are heavy — commercial buildings, industrial floors and other demanding structures.", "Your structural engineer decides the grade. We design the mix to reach it."],
  ["What we need to plan your pour", "To give you an accurate quotation we need four things: the grade, the quantity in cubic metres, the location of your site, and the date and time you want to pour. It also helps to know how the concrete will be placed — directly from the truck or with a pump — and whether the truck can reach the pour point."],
  ["After the concrete is placed", "Concrete gains its strength over time, and only if it stays moist. Keep the surface wet for at least seven days, and longer in hot, dry weather. Do not remove the supports under slabs and beams until your engineer says the concrete is strong enough. Good curing costs very little and makes the difference between a surface that lasts and one that cracks."],
] as const;

const serviceOverview = [
  { title: "Ready-mix supply", text: "Fresh concrete is weighed, batched and mixed at our plant, then delivered in transit mixers. The drum keeps turning throughout the journey so the concrete reaches your site uniform, workable and ready to place." },
  { title: "Concrete pumping", text: "Pump support places concrete on upper floors, in deep foundations and in areas a truck cannot reach directly. A planned pumping sequence keeps placement moving and helps your crew maintain a continuous pour." },
  { title: "Mix design and consultation", text: "We consider your structural drawings, exposure conditions, placement method and programme before confirming the grade and mix. Our team can also guide you on workability, admixtures, placement and curing." },
  { title: "Quality testing and dispatch", text: "Fresh-concrete checks are made before dispatch, and 7-day and 28-day cube strength reports are available for the grades we supply. Deliveries are scheduled in the right order and at the right interval for your pour." },
];

const whyChooseUs = [
  { title: "Consistent quality in every load", text: "Selected cement, graded aggregates and carefully controlled water and admixtures go into every batch. Computerised batching follows the agreed mix design, helping the first truck and the last truck deliver the same specified concrete." },
  { title: "Testing that supports your engineer", text: "Raw materials are inspected on arrival and fresh concrete is checked before dispatch. Cube samples are tested at 7 and 28 days, with strength reports available for every grade, so your project team has a clear quality record." },
  { title: "Deliveries planned around the pour", text: "We plan truck timing around your quantity, crew, pump and site access rather than simply sending vehicles one after another. This helps avoid long waits, rushed placement and unnecessary interruptions during continuous pours." },
  { title: "Practical support before and during supply", text: "From choosing between standard and customised grades to planning pumping and curing, our team stays available throughout the order. Clear communication helps you prepare the site and know what to expect before each truck arrives." },
  { title: "A cleaner, more efficient worksite", text: "Ready-mix removes the need to store bags of cement, sand and aggregates at your site. It reduces manual mixing, dust and material wastage, while giving your crew more space and time to focus on placement and finishing." },
  { title: "A dependable long-term partner", text: "We treat every order as part of an ongoing relationship, not just a single delivery. Straightforward advice, planned dispatch and responsive site support help homeowners, contractors and engineers build with greater confidence." },
];

function Index() {
  return (
    <>
      {/* Hero — matches the owner's reference design */}
      <section className="bg-hero">
        <div className="relative isolate overflow-hidden lg:min-h-[clamp(27rem,60svh,32rem)]">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10 hidden lg:block" />
          <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 -z-10 hidden lg:block" />
          <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[50%] lg:[clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]">
            <picture>
            <source media="(max-width: 1023px)" srcSet={blankPixel} />
            <img
              src={heroWide}
              alt="Shree Rama transit mixer trucks lined up in front of the cement silos at the batching plant"
              fetchPriority="high"
              width={1142}
              height={914}
              decoding="async"
              className="hidden size-full object-cover object-[60%_100%] lg:block"
            />
            </picture>
          </div>
          <div className="container-x relative pt-11 pb-10 md:pt-20 md:pb-14 lg:max-w-none lg:px-[5%] lg:flex lg:min-h-[clamp(27rem,60svh,32rem)] lg:items-center lg:py-12">
            <div className="lg:max-w-[56%]">
              <h1 className="hero-rise text-[clamp(2.6rem,4vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
                Shree Rama<br />
                <span className="lg:whitespace-nowrap"><span className="hero-underline text-accent">Ready Mix</span> Concrete</span>
              </h1>
              <ul className="hero-rise mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-base text-ink/75 [animation-delay:120ms] sm:gap-x-3 md:mt-6 md:text-lg lg:flex-nowrap lg:whitespace-nowrap">
                {["Superior Quality", "On-Time Delivery", "Stronger Construction"].map((t, i) => (
                  <li key={t} className="flex items-center gap-2 sm:gap-3">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent sm:hidden" />
                    {i > 0 && <span aria-hidden="true" className="hidden h-5 w-px bg-ink/35 sm:block" />}
                    {t}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="hero-rise btn btn-ink btn-pill mt-8 [animation-delay:240ms] md:mt-10">
                Get a Quote
                <span className="grid size-7 place-items-center rounded-full bg-accent text-accent-foreground"><ArrowRight className="size-3.5" /></span>
              </Link>
            </div>
          </div>
          <picture>
          <source media="(min-width: 1024px)" srcSet={blankPixel} />
          <img
            src={heroBg}
            fetchPriority="high"
            decoding="async"
            alt=""
            aria-hidden="true"
            width={1200}
            height={900}
            className="hero-blend -mt-14 block aspect-[4/3] w-full object-contain sm:-mt-20 lg:hidden"
          />
          </picture>
        </div>

        {/* Feature strip */}
        <div className="relative isolate overflow-hidden border-t border-border/60 bg-card">
          <ul className="container-x grid grid-cols-3 gap-3 pt-6 pb-14 sm:gap-6 lg:flex lg:py-8 lg:max-w-none lg:gap-0 lg:px-[5%]">
            {highlights.map(({ icon: Icon, title }, i) => (
              <li key={title} className={`flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left lg:pr-12 ${i > 0 ? "sm:border-l sm:border-border sm:pl-6 lg:pl-12" : ""}`}>
                <Icon className="size-8 shrink-0 text-accent md:size-10" strokeWidth={1.6} />
                <span className="text-sm font-medium leading-snug text-ink md:text-lg">{title}</span>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 -z-10 h-10 w-3/4 lg:h-full lg:w-[48%]">
            <span className="absolute inset-0 bg-accent [clip-path:polygon(42%_100%,100%_0,100%_100%)]" />
            <span className="absolute inset-0 bg-ink [clip-path:polygon(4%_100%,100%_30%,100%_100%)]" />
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="container-x pt-20 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <Eyebrow>Where we deliver</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-primary">Every kind of build, across Mahabubnagar.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">We supply ready-mix concrete for homes, commercial buildings, industrial floors and public works. We are based in Mahabubnagar District, Telangana, and all of our services are available to sites within the district and the nearby areas around it.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">If your site is in or around Mahabubnagar, tell us where it is and we will confirm delivery and plan the pour with you.</p>
          </div>
          <dl className="divide-y divide-border border-y border-border">
            {sectors.map(({ title, text }) => (
              <div key={title} className="py-5 md:py-6">
                <dt className="flex items-center gap-3 font-display text-xl font-bold tracking-tight text-primary md:text-2xl"><span aria-hidden="true" className="h-5 w-0.5 shrink-0 bg-accent" />{title}</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Introduction */}
      <section className="container-x grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img src={introPlant} alt="Batching plant with silos and a transit mixer" loading="lazy" width={900} height={1200} className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
          <img src={introPour} alt="Crew placing pumped concrete on a reinforced slab" loading="lazy" width={900} height={1200} className="mt-10 aspect-[3/4] w-full rounded-[2rem] object-cover shadow-soft" />
        </div>
        <div>
          <Eyebrow>Company introduction</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">Concrete you can build your reputation on.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Shree Rama Ready Mix Concrete produces engineered concrete in a computerised batching plant, using graded aggregates, quality cement and precise water-cement control. Every mix is designed to your specification and checked before it leaves our plant, so the concrete that reaches your site is exactly what your structure needs.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Over the years we have completed many projects — from individual homes and apartment blocks to commercial complexes, warehouses and public works. Builders return to us because our quality is consistent, our deliveries are on time and our team stays involved from the first enquiry to the final pour.</p>
          <Link to="/about" className="btn btn-dark mt-8">More About Us <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* How we work */}
      <section className="border-y border-border bg-card pt-16 md:pt-20">
        <div className="container-x">
        <div className="max-w-2xl">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-primary">From your enquiry to the final pour.</h2>
        </div>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-primary/15 pt-5">
              <span className="font-display text-sm font-bold tracking-widest text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
        <TruckBand />
        </div>
      </section>

      {/* Reading guide */}
      <section className="container-x pb-20 md:pb-24">
        <div className="grid gap-10 pt-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 md:pt-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>About ready-mix concrete</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight text-primary">What ready-mix concrete is, and what it does for your build.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">A short guide for owners, engineers and contractors who want to understand what they are ordering before the first truck arrives.</p>
          </div>
          <div className="divide-y divide-border">
            {guide.map(([title, ...paras], i) => (
              <article key={title} className="py-9 first:pt-0 last:pb-0 md:py-10">
                <p className="font-display text-sm font-bold tracking-[0.2em] text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-[clamp(1.5rem,3vw,1.875rem)] font-bold leading-tight tracking-tight text-primary">{title}</h3>
                <span aria-hidden="true" className="mt-4 block h-0.5 w-12 bg-accent" />
                {paras.map((t, j) => (
                  <p key={t} className={`leading-[1.75] text-muted-foreground ${j === 0 ? "mt-5" : "mt-4"}`}>{t}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative isolate overflow-hidden border-y border-border py-20 md:py-24">
        <PhotoBackdrop src={lightBg} position="50% 70%" />
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Services overview</Eyebrow>
            <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">Everything your pour needs, from one partner.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">We handle the complete concrete process so your site team can focus on building.</p>
          </div>
          <div className="border-y border-border">
            {serviceOverview.map(({ title, text }, i) => (
              <article key={title} className={`py-7 ${i > 0 ? "border-t border-border" : ""}`}>
                <span aria-hidden="true" className="block h-0.5 w-10 bg-accent" />
                <h3 className="mt-4 text-xl font-bold leading-snug text-primary md:text-2xl">{title}</h3>
                <p className="mt-3 leading-[1.75] text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="container-x grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2">
        <img src={slab} alt="Large commercial slab being finished" loading="lazy" className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift lg:order-2" />
        <div>
          <Eyebrow>Concrete products</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">A grade for every structure.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">We supply standard grades <strong className="text-primary">M10 to M25</strong> for PCC, levelling, residential slabs, beams, columns and footings, and high-strength grades <strong className="text-primary">M30 to M40</strong> for commercial buildings, heavy slabs and industrial floors.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">For demanding work we also produce specialty mixes — pump mix, self-compacting, waterproof, fibre-reinforced, early-strength and lightweight concrete — each designed for the job it has to do. If your structure needs something different, we also supply <strong className="text-primary">customised grades</strong> made to your engineer's specification.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Concrete is only part of what we do. We also offer <strong className="text-primary">concrete pumping</strong>, <strong className="text-primary">dispatch services</strong> that plan and track every truck, and <strong className="text-primary">mix consultation</strong> to help you choose the right mix before you order.</p>
          <Link to="/products" className="btn btn-outline mt-8">View All Products <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      {/* Completed projects */}
      <section className="border-y border-border bg-card py-20 md:py-24">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div><Eyebrow>Completed projects</Eyebrow><h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">Many projects completed, many more to come.</h2></div>
            <p className="leading-relaxed text-muted-foreground">Our concrete stands in foundations, floor slabs, multi-storey frames and roads across the region. Each project has strengthened our experience in planning pours of every size and complexity.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {[{ i: slab, t: "Commercial slabs" }, { i: pour, t: "Foundations" }, { i: skyline, t: "High-rise frames" }, { i: fleet, t: "Large pours" }].map((g) => (
              <figure key={g.t} className="group overflow-hidden rounded-lg border border-border bg-card">
                <div className="overflow-hidden"><img src={g.i} alt={g.t} loading="lazy" className="aspect-[4/3] w-full object-cover md:aspect-[4/5]" /></div>
                <figcaption className="border-t border-border px-4 py-3 text-sm font-semibold text-primary md:px-5 md:py-3.5">{g.t}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10"><Link to="/projects" className="btn btn-outline">View Project Gallery <ArrowRight className="size-4" /></Link></div>
        </div>
      </section>

      {/* Why us + achievements */}
      <section className="bg-card py-16 md:py-24">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
            <div>
              <Eyebrow>Why choose us?</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-primary md:text-4xl">The reliable choice for stronger construction.</h2>
            </div>
            <div>
              <p className="leading-relaxed text-muted-foreground">Good concrete depends on more than a grade printed on a delivery note. Materials, batching, testing, transport and placement all have to work together.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">We bring those steps together with careful plant control, planned deliveries and practical support from your first enquiry to the final pour.</p>
            </div>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <img src={lightFleet} alt="Shree Rama concrete mixer fleet at the batching plant" loading="lazy" width={1229} height={768} className="aspect-[8/5] w-full rounded-lg object-cover lg:sticky lg:top-28" />
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {whyChooseUs.map(({ title, text }) => (
                <article key={title} className="border-t border-border pt-6">
                  <span aria-hidden="true" className="block h-0.5 w-10 bg-accent" />
                  <h3 className="mt-4 text-xl font-bold leading-snug text-primary">{title}</h3>
                  <p className="mt-3 text-sm leading-[1.75] text-muted-foreground md:text-base">{text}</p>
                </article>
              ))}
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-border py-8 md:grid-cols-4">
            {[["Many", "Projects completed"], ["M10–M40", "Grades produced"], ["100%", "Batch-tested mixes"], ["On-time", "Planned deliveries"]].map(([value, label]) => (
              <div key={label} className="md:border-l md:border-border md:pl-8 md:first:border-0 md:first:pl-0">
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-2 font-display text-2xl font-bold text-primary md:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Quality certifications */}
      <section className="container-x grid gap-12 py-20 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Quality certifications</Eyebrow>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight text-primary">Built to recognised standards.</h2>
        </div>
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p>Our concrete is designed and produced in line with Indian Standards — <strong className="text-primary">IS 456</strong> for plain and reinforced concrete, <strong className="text-primary">IS 10262</strong> for mix proportioning and <strong className="text-primary">IS 4926</strong> for ready-mixed concrete practice.</p>
          <p>Raw materials are checked on arrival, and 7-day and 28-day cube strength reports are available for every grade we supply, giving engineers and clients complete confidence in the structure.</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative isolate overflow-hidden border-y border-border py-12 md:py-16">
        <PhotoBackdrop src={lightBg} position="30% 40%" />
        <div className="container-x">
          <div><Eyebrow>Client testimonials</Eyebrow><h2 className="mt-4 text-2xl font-bold text-primary md:text-3xl">What builders say</h2></div>
          <div className="mt-9 grid gap-5 md:grid-cols-3 md:gap-6">
            {[["The concrete arrived exactly on schedule and the slab finish was excellent. Very professional team.", "Residential builder"], ["Consistent quality across every truck. Their pump support made our upper-floor pours easy.", "Site engineer, commercial complex"], ["Clear communication, honest quantities and test reports whenever we needed them.", "Contractor, industrial shed"]].map(([q, n]) => (
              <figure key={n} className="flex flex-col rounded-lg border border-border bg-card/90 p-5 shadow-soft md:p-6">
                <Quote aria-hidden="true" className="size-5 text-accent" strokeWidth={1.5} />
                <blockquote className="mt-3 flex-1 text-sm md:text-base leading-relaxed text-primary">“{q}”</blockquote>
                <figcaption className="mt-5 border-t border-border pt-3 text-xs font-semibold leading-relaxed text-muted-foreground">{n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>


      {/* Quote + contact */}
      <section className="relative isolate overflow-hidden border-t border-border pb-24 pt-12 md:pb-28 md:pt-16">
        <TouchBackdrop />
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Get in touch</p>
              <h2 className="mt-2 text-2xl font-bold leading-snug text-primary md:text-[1.75rem]">Ready to start your project?</h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">Share your grade, quantity and site location — we'll plan the right mix and delivery schedule for you.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-accent btn-sm">Request a Quote <ArrowRight className="size-4" /></Link>
              </div>
            </div>
            <ul className="grid gap-3 border-t border-border pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              {contact.phones.map((p) => (
                <li key={p}><a href={telHref(p)} className="contact-line"><Phone className="size-4 shrink-0 text-accent" />{p}</a></li>
              ))}
              <li><a href={mailHref} className="contact-line break-all"><Mail className="size-4 shrink-0 text-accent" />{contact.email}</a></li>
              <li><a href={locationUrl} target="_blank" rel="noopener noreferrer" className="contact-line"><MapPin className="size-4 shrink-0 text-accent" />View our plant on Google Maps<ArrowUpRight className="size-4 shrink-0 text-accent" /></a></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
